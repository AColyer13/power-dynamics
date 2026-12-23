(function () {
  "use strict";

  var state = {
    library: null,
    pagesBySlug: {},
    pagesByRoute: {},
    theme: "dark",
  };

  var main = document.getElementById("main");
  var searchInput = document.getElementById("search-input");
  var themeToggle = document.getElementById("theme-toggle");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    themeToggle.textContent = state.theme === "dark" ? "Light" : "Dark";
    themeToggle.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
    try {
      localStorage.setItem("aoi-theme", state.theme);
    } catch (err) {
      /* private mode */
    }
  }

  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("aoi-theme");
    } catch (err) {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      return;
    }
    setTheme("dark");
  }

  function parseHash() {
    var raw = location.hash.replace(/^#/, "") || "/";
    var query = "";
    var qIndex = raw.indexOf("?");
    if (qIndex !== -1) {
      query = raw.slice(qIndex + 1);
      raw = raw.slice(0, qIndex);
    }
    if (!raw.startsWith("/")) raw = "/" + raw;
    var params = {};
    query.split("&").forEach(function (pair) {
      if (!pair) return;
      var parts = pair.split("=");
      params[decodeURIComponent(parts[0])] = decodeURIComponent(parts.slice(1).join("=") || "");
    });
    return { path: raw.replace(/\/+$/, "") || "/", params: params };
  }

  function typeLabel(type) {
    if (type === "source") return "Source";
    if (type === "entity") return "Entity";
    if (type === "concept") return "Concept";
    if (type === "synthesis") return "Synthesis";
    if (type === "brief") return "Brief";
    if (type === "index") return "Index";
    if (type === "log") return "Log";
    return type;
  }

  function statusClass(status) {
    var value = String(status || "").toUpperCase();
    if (value.indexOf("CONTESTED") !== -1) return "status-contested";
    if (value.indexOf("KEEP") !== -1) return "status-keep";
    if (value.indexOf("DROP") !== -1) return "status-drop";
    return "status-plain";
  }

  function pageCard(page) {
    return (
      '<a class="card" href="' +
      escapeHtml(page.route) +
      '">' +
      '<span class="card-kicker">' +
      escapeHtml(typeLabel(page.type)) +
      "</span>" +
      "<strong>" +
      escapeHtml(page.title) +
      "</strong>" +
      "<span class=\"card-summary\">" +
      escapeHtml(page.summary || "") +
      "</span>" +
        (page.statusShort || page.status
        ? '<span class="status ' + statusClass(page.status) + '">' + escapeHtml(page.statusShort || page.status) + "</span>"
        : "") +
      "</a>"
    );
  }

  function renderHome() {
    var lib = state.library;
    var corrections = state.pagesBySlug["site-corrections"];
    var paths = lib.paths
      .map(function (path) {
        return (
          '<article class="path-card">' +
          "<h2>" +
          escapeHtml(path.title) +
          "</h2>" +
          "<p>" +
          escapeHtml(path.blurb) +
          "</p>" +
          "<ul>" +
          path.items
            .map(function (item) {
              return (
                "<li><a href=\"" +
                escapeHtml(item.route) +
                '">' +
                escapeHtml(item.title) +
                "</a></li>"
              );
            })
            .join("") +
          "</ul>" +
          "</article>"
        );
      })
      .join("");

    var shelves = (lib.shelves || [])
      .map(function (shelf) {
        return (
          '<article class="path-card">' +
          "<h2><a href=\"" +
          escapeHtml(shelf.route) +
          '">' +
          escapeHtml(shelf.title) +
          "</a></h2>" +
          "<p>" +
          escapeHtml(shelf.blurb) +
          "</p>" +
          "<ol class=\"rank-list\">" +
          shelf.items
            .map(function (item) {
              var rankHtml = item.rank
                ? '<span class="rank rank-' +
                  escapeHtml(item.rank) +
                  '">' +
                  escapeHtml(rankLabel(item.rank)) +
                  "</span> "
                : "";
              return (
                "<li>" +
                rankHtml +
                "<a href=\"" +
                escapeHtml(item.route) +
                '">' +
                escapeHtml(item.title) +
                "</a></li>"
              );
            })
            .join("") +
          "</ol>" +
          "</article>"
        );
      })
      .join("");

    main.innerHTML =
      '<section class="hero">' +
      '<p class="eyebrow">Decoded and defended against</p>' +
      "<h1>Architecture of Influence</h1>" +
      '<p class="standfirst">A library on power dynamics, Machiavellian literature, and strategic influence. The site treats influence as something to decode and defend against: historical texts, game-theoretic mechanisms, and psychological research, in a clinical voice.</p>' +
      '<p class="hero-note">Every reading uses the same four parts: The Principle, The Mechanism, The Historical / Real-World Case, and The Defense. The sentences on those pages come from the compiled wiki, including the corrections recorded in <a href="#/syntheses/site-corrections">site-corrections</a>.</p>' +
      '<dl class="counts">' +
      "<div><dt>Sources</dt><dd>" +
      lib.counts.sources +
      "</dd></div>" +
      "<div><dt>Entities</dt><dd>" +
      lib.counts.entities +
      "</dd></div>" +
      "<div><dt>Concepts</dt><dd>" +
      lib.counts.concepts +
      "</dd></div>" +
      "<div><dt>Syntheses</dt><dd>" +
      lib.counts.syntheses +
      "</dd></div>" +
      "</dl>" +
      "</section>" +
      '<section class="section">' +
      "<h2>Four readings</h2>" +
      '<div class="path-grid">' +
      paths +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      "<h2>Topic shelves</h2>" +
      '<p class="hero-note">Four shelves rank three books good, better, and best. That order is the recommendation list\'s ranking. It is not a finding that one book works better than another. A fifth shelf gathers strategy and power books for recognizing those tactics. Notes are on <a href="#/syntheses/topic-shelves">topic-shelves</a>.</p>' +
      '<div class="path-grid">' +
      shelves +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      "<h2>Corrections on the record</h2>" +
      "<p>" +
      escapeHtml(corrections.summary) +
      "</p>" +
      '<p><a class="text-link" href="#/syntheses/site-corrections">Read the synthesis</a> · <a class="text-link" href="#/index">Open the wiki index</a> · <a class="text-link" href="#/brief">Read the research brief</a></p>' +
      "</section>";
  }

  function rankLabel(rank) {
    if (rank === "good") return "Good";
    if (rank === "better") return "Better";
    if (rank === "best") return "Best";
    return rank;
  }

  function shelfBook(item) {
    var related = (item.related || [])
      .map(function (link) {
        return '<a href="' + escapeHtml(link.route) + '">' + escapeHtml(link.title) + "</a>";
      })
      .join(" · ");
    return (
      '<article class="shelf-book">' +
      (item.rank
        ? '<span class="rank rank-' +
          escapeHtml(item.rank) +
          '">' +
          escapeHtml(rankLabel(item.rank)) +
          "</span>"
        : "") +
      "<h3><a href=\"" +
      escapeHtml(item.route) +
      '">' +
      escapeHtml(item.title) +
      "</a></h3>" +
      '<p class="shelf-author">' +
      escapeHtml(item.author) +
      "</p>" +
      "<p>" +
      escapeHtml(item.summary || "") +
      "</p>" +
      (related ? '<p class="shelf-related">Already in the library: ' + related + "</p>" : "") +
      "</article>"
    );
  }

  function renderShelves() {
    var shelves = state.library.shelves || [];
    main.innerHTML =
      '<header class="page-head">' +
      '<p class="eyebrow">Reading shelves</p>' +
      "<h1>Topic shelves</h1>" +
      '<p class="standfirst">Four topics rank three books good, better, and best. That ranking is the recommendation list\'s order. A further shelf gathers strategy and power books so a reader can recognize the tactics they describe. Descriptions come from the wiki source notes.</p>' +
      "</header>" +
      shelves
        .map(function (shelf) {
          return (
            '<section class="section" id="' +
            escapeHtml(shelf.id) +
            '">' +
            "<h2><a href=\"" +
            escapeHtml(shelf.route) +
            '">' +
            escapeHtml(shelf.title) +
            "</a></h2>" +
            "<p>" +
            escapeHtml(shelf.blurb) +
            "</p>" +
            '<div class="shelf-grid">' +
            shelf.items.map(shelfBook).join("") +
            "</div>" +
            "</section>"
          );
        })
        .join("") +
      '<p class="hero-note"><a class="text-link" href="#/syntheses/topic-shelves">Read the shelf notes</a></p>';
  }

  function renderShelf(id) {
    var shelf = (state.library.shelves || []).find(function (item) {
      return item.id === id;
    });
    if (!shelf) {
      renderMissing();
      return;
    }
    main.innerHTML =
      '<header class="page-head">' +
      '<p class="eyebrow">Topic shelf</p>' +
      "<h1>" +
      escapeHtml(shelf.title) +
      "</h1>" +
      '<p class="standfirst">' +
      escapeHtml(shelf.blurb) +
      "</p>" +
      "</header>" +
      '<div class="shelf-grid">' +
      shelf.items.map(shelfBook).join("") +
      "</div>" +
      '<p class="hero-note"><a class="text-link" href="#/shelves">All shelves</a> · <a class="text-link" href="#/syntheses/topic-shelves">Shelf notes</a></p>';
  }

  function renderDecode() {
    var paths = state.library.paths
      .map(function (path) {
        return (
          '<section class="section" id="' +
          escapeHtml(path.id) +
          '">' +
          "<h2>" +
          escapeHtml(path.title) +
          "</h2>" +
          "<p>" +
          escapeHtml(path.blurb) +
          "</p>" +
          '<div class="card-grid">' +
          path.items
            .map(function (item) {
              return pageCard(state.pagesBySlug[item.slug]);
            })
            .join("") +
          "</div>" +
          "</section>"
        );
      })
      .join("");

    main.innerHTML =
      '<header class="page-head">' +
      '<p class="eyebrow">Reading frame</p>' +
      "<h1>Decode and defend</h1>" +
      '<p class="standfirst">The four parts below group the wiki pages the brief already names. Open a concept to see the Principle, Mechanism, Case, and Defense drawn from those files.</p>' +
      "</header>" +
      paths;
  }

  function currentFilter() {
    var route = parseHash();
    return route.params.type || "all";
  }

  function renderLibrary() {
    var filter = currentFilter();
    var types = [
      { id: "all", label: "All" },
      { id: "synthesis", label: "Syntheses" },
      { id: "source", label: "Sources" },
      { id: "entity", label: "Entities" },
      { id: "concept", label: "Concepts" },
    ];
    var pages = state.library.pages.filter(function (page) {
      if (filter === "all") return page.type !== "log";
      if (filter === "synthesis") return page.type === "synthesis";
      return page.type === filter;
    });

    main.innerHTML =
      '<header class="page-head">' +
      '<p class="eyebrow">Catalog</p>' +
      "<h1>Library</h1>" +
      '<p class="standfirst">Filter the compiled wiki by type. Summaries are the index lines where the catalog supplies them.</p>' +
      "</header>" +
      '<div class="filters" role="tablist" aria-label="Library filters">' +
      types
        .map(function (type) {
          var href = type.id === "all" ? "#/library" : "#/library?type=" + type.id;
          var current = filter === type.id ? ' aria-current="page"' : "";
          return '<a class="filter"' + current + ' href="' + href + '">' + type.label + "</a>";
        })
        .join("") +
      "</div>" +
      '<p class="result-count">' +
      pages.length +
      " pages</p>" +
      '<div class="card-grid">' +
      pages.map(pageCard).join("") +
      "</div>";
  }

  function highlight(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    var pattern = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(pattern, "ig"), function (match) {
      return "<mark>" + match + "</mark>";
    });
  }

  function renderSearch(query) {
    var q = (query || "").trim();
    var results = [];
    if (q) {
      var needle = q.toLowerCase();
      results = state.library.pages
        .map(function (page) {
          var hay = (page.title + " " + page.summary + " " + page.text).toLowerCase();
          var index = hay.indexOf(needle);
          if (index === -1) return null;
          var start = Math.max(0, index - 80);
          var snippet = page.text.slice(start, start + 220);
          return { page: page, snippet: snippet, score: page.title.toLowerCase().indexOf(needle) === -1 ? 1 : 0 };
        })
        .filter(Boolean)
        .sort(function (a, b) {
          return a.score - b.score || a.page.title.localeCompare(b.page.title);
        });
    }

    main.innerHTML =
      '<header class="page-head">' +
      '<p class="eyebrow">Full-text search</p>' +
      "<h1>Search</h1>" +
      '<p class="standfirst">Search runs in the browser over the compiled titles, summaries, and page text.</p>' +
      "</header>" +
      (q
        ? '<p class="result-count">' + results.length + " matches for “" + escapeHtml(q) + "”</p>"
        : '<p class="result-count">Enter a term in the search field.</p>') +
      '<div class="search-results">' +
      results
        .map(function (result) {
          return (
            '<a class="search-hit" href="' +
            escapeHtml(result.page.route) +
            '">' +
            '<span class="card-kicker">' +
            escapeHtml(typeLabel(result.page.type)) +
            "</span>" +
            "<strong>" +
            highlight(result.page.title, q) +
            "</strong>" +
            "<span>" +
            highlight(result.snippet, q) +
            "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>";
  }

  function readingBlock(title, bodyHtml) {
    return (
      '<section class="reading-block">' +
      "<h2>" +
      escapeHtml(title) +
      "</h2>" +
      bodyHtml +
      "</section>"
    );
  }

  function citeBits(bits) {
    if (!bits || !bits.length) {
      return "<p>The compiled pages for this entry do not isolate a separate passage for this part. The full record follows.</p>";
    }
    return bits
      .map(function (bit) {
        return (
          "<blockquote><p>" +
          escapeHtml(bit.text) +
          '</p><footer><a href="' +
          escapeHtml(bit.route) +
          '">' +
          escapeHtml(bit.title) +
          "</a></footer></blockquote>"
        );
      })
      .join("");
  }

  function renderReading(page) {
    if (!page.reading) return "";
    var reading = page.reading;
    return (
      '<section class="reading-frame" aria-label="Four-part reading">' +
      readingBlock(
        "The Principle",
        "<blockquote><p>" +
          escapeHtml(reading.principle.text) +
          "</p><footer>" +
          escapeHtml(reading.principle.title) +
          "</footer></blockquote>"
      ) +
      readingBlock("The Mechanism", citeBits(reading.mechanism)) +
      readingBlock("The Historical / Real-World Case", citeBits(reading.caseStudy)) +
      readingBlock("The Defense", citeBits(reading.defense)) +
      '<p class="reading-note">These four parts quote the compiled wiki. The full page, including superseded lines and contested pairs, follows.</p>' +
      "</section>"
    );
  }

  function renderPage(page) {
    var related = page.links
      .map(function (slug) {
        return state.pagesBySlug[slug];
      })
      .filter(Boolean);

    main.innerHTML =
      '<article class="wiki-page">' +
      '<header class="page-head">' +
      '<p class="eyebrow">' +
      escapeHtml(typeLabel(page.type)) +
      "</p>" +
      "<h1>" +
      escapeHtml(page.title) +
      "</h1>" +
      (page.status
        ? '<p class="status ' + statusClass(page.status) + '">' + escapeHtml(page.status) + "</p>"
        : "") +
      (page.summary ? '<p class="standfirst">' + escapeHtml(page.summary) + "</p>" : "") +
      "</header>" +
      renderReading(page) +
      '<div class="prose">' +
      page.html +
      "</div>" +
      (related.length
        ? '<aside class="related"><h2>Linked pages</h2><ul>' +
          related
            .map(function (item) {
              return (
                '<li><a href="' +
                escapeHtml(item.route) +
                '">' +
                escapeHtml(item.title) +
                "</a></li>"
              );
            })
            .join("") +
          "</ul></aside>"
        : "") +
      "</article>";
  }

  function renderMissing() {
    main.innerHTML =
      '<header class="page-head">' +
      "<h1>Page not in this library</h1>" +
      '<p class="standfirst">The hash route does not match a compiled wiki page. Return to <a href="#/library">the library</a>.</p>' +
      "</header>";
  }

  function setActiveNav(path) {
    var key = "home";
    if (path.indexOf("/decode") === 0) key = "decode";
    else if (path.indexOf("/shelves") === 0) key = "shelves";
    else if (path.indexOf("/library") === 0 || path.indexOf("/sources") === 0 || path.indexOf("/entities") === 0 || path.indexOf("/concepts") === 0) {
      key = "library";
    } else if (path.indexOf("/syntheses") === 0) key = "corrections";
    else if (path.indexOf("/brief") === 0) key = "brief";
    else if (path.indexOf("/search") === 0) key = "";
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
      if (link.getAttribute("data-nav") === key) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function render() {
    if (!state.library) return;
    var route = parseHash();
    var path = route.path;
    setActiveNav(path);
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");

    if (path === "/") renderHome();
    else if (path === "/decode") renderDecode();
    else if (path === "/shelves") renderShelves();
    else if (path.indexOf("/shelves/") === 0) renderShelf(path.slice("/shelves/".length));
    else if (path === "/library") renderLibrary();
    else if (path === "/search") renderSearch(route.params.q || searchInput.value);
    else if (state.pagesByRoute["#" + path]) renderPage(state.pagesByRoute["#" + path]);
    else renderMissing();

    var heading = main.querySelector("h1");
    document.title = heading
      ? heading.textContent + " · Architecture of Influence"
      : "Architecture of Influence";
    if (path === "/search" && route.params.q && searchInput.value !== route.params.q) {
      searchInput.value = route.params.q;
    }
    if (document.activeElement !== searchInput) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function bind() {
    themeToggle.addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    navToggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    var searchTimer = null;
    function runSearch() {
      var q = searchInput.value.trim();
      location.hash = q ? "#/search?q=" + encodeURIComponent(q) : "#/search";
    }

    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") runSearch();
    });

    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, 180);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "/" && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
    });

    window.addEventListener("hashchange", render);
  }

  initTheme();
  bind();

  fetch("./data/library.json")
    .then(function (response) {
      if (!response.ok) throw new Error("library.json missing");
      return response.json();
    })
    .then(function (library) {
      state.library = library;
      library.pages.forEach(function (page) {
        state.pagesBySlug[page.slug] = page;
        state.pagesByRoute[page.route] = page;
      });
      if (!location.hash) location.hash = "#/";
      else render();
    })
    .catch(function (err) {
      main.innerHTML =
        "<h1>The library did not load</h1><p>" + escapeHtml(err.message) + "</p>";
    });
})();
