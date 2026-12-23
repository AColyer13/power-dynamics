#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const SITE_SRC = path.join(ROOT, "site");

const SOURCE_FILES = [
  "asch-1956.md",
  "axelrod-hamilton-1981.md",
  "bernays-propaganda-1928.md",
  "cialdini-influence-1984.md",
  "cialdini-influence-2009.md",
  "cialdini-influence-2021.md",
  "duke-thinking-in-bets-2018.md",
  "french-raven-1959.md",
  "galef-scout-mindset-2021.md",
  "ghdi-ems-dispatch-1870.md",
  "giles-art-of-war-132.md",
  "greene-48-laws-of-power.md",
  "greene-laws-human-nature-2018.md",
  "gutenberg-prince-1232.md",
  "hagger-chatzisarantis-2015.md",
  "haney-banks-zimbardo-1973.md",
  "haslam-reicher-van-bavel-2019.md",
  "jacobs-art-of-worldly-wisdom-1904.md",
  "kahneman-thinking-fast-slow-2011.md",
  "klein-etal-2014.md",
  "klein-sources-of-power-1998.md",
  "konnikova-confidence-game-2016.md",
  "le-texier-2019.md",
  "lifton-thought-reform-1961.md",
  "lyons-dark-triad-2019.md",
  "mcguire-1961-resistance.md",
  "mcguire-papageorgis-1961.md",
  "mercier-sperber-enigma-2017.md",
  "milgram-1963.md",
  "papageorgis-mcguire-1961.md",
  "paulhus-williams-2002.md",
  "raven-1964-social-influence.md",
  "raven-1974-home-school.md",
  "raven-2008-bases.md",
  "roozenbeek-linden-2019.md",
  "sagan-demon-haunted-world-1996.md",
  "steiner-fishbein-1965.md",
  "tversky-kahneman-1974.md",
];

const ENTITY_FILES = [
  "amos-tversky-daniel-kahneman.md",
  "baltasar-gracian.md",
  "demetrios-papageorgis.md",
  "haney-banks-zimbardo.md",
  "haslam-reicher-van-bavel.md",
  "john-french-bertram-raven.md",
  "jon-roozenbeek-sander-van-der-linden.md",
  "martin-hagger-nikos-chatzisarantis.md",
  "niccolo-machiavelli.md",
  "otto-von-bismarck.md",
  "richard-klein-brian-nosek.md",
  "robert-axelrod-william-hamilton.md",
  "robert-b-cialdini.md",
  "solomon-e-asch.md",
  "stanley-milgram.md",
  "sun-tzu.md",
  "thibault-le-texier.md",
  "william-j-mcguire.md",
];

const CONCEPT_FILES = [
  "anchoring-1974.md",
  "asch-majority-errors-1956.md",
  "bad-news-prebunking.md",
  "cialdini-six-principles.md",
  "deception-giles-chapter-i.md",
  "ego-depletion-rrr-2015.md",
  "ems-dispatch-omissions.md",
  "french-raven-five-bases.md",
  "jacobs-concealment.md",
  "many-labs-anchoring-currency-2014.md",
  "mcguire-inoculation-1961.md",
  "milgram-obedience-1963.md",
  "princely-faith.md",
  "spe-archive-leadership-2019.md",
  "tit-for-tat-1981.md",
];

const ALLOWLIST = [
  { rel: "research/research-brief.md", type: "brief", slug: "research-brief", route: "#/brief" },
  { rel: "research/wiki/index.md", type: "index", slug: "index", route: "#/index" },
  { rel: "research/wiki/log.md", type: "log", slug: "log", route: "#/log" },
  {
    rel: "research/wiki/syntheses/site-corrections.md",
    type: "synthesis",
    slug: "site-corrections",
    route: "#/syntheses/site-corrections",
  },
  {
    rel: "research/wiki/syntheses/topic-shelves.md",
    type: "synthesis",
    slug: "topic-shelves",
    route: "#/syntheses/topic-shelves",
  },
  ...SOURCE_FILES.map((name) => ({
    rel: "research/wiki/sources/" + name,
    type: "source",
    slug: name.replace(/\.md$/, ""),
    route: "#/sources/" + name.replace(/\.md$/, ""),
  })),
  ...ENTITY_FILES.map((name) => ({
    rel: "research/wiki/entities/" + name,
    type: "entity",
    slug: name.replace(/\.md$/, ""),
    route: "#/entities/" + name.replace(/\.md$/, ""),
  })),
  ...CONCEPT_FILES.map((name) => ({
    rel: "research/wiki/concepts/" + name,
    type: "concept",
    slug: name.replace(/\.md$/, ""),
    route: "#/concepts/" + name.replace(/\.md$/, ""),
  })),
];

const SITE_ASSETS = [
  "index.html",
  "404.html",
  "assets/site.css",
  "assets/site.js",
];

const SHELVES = [
  {
    id: "dangerous-psychology",
    title: "Dangerous Psychology",
    blurb:
      "Personality, confidence games, and the Dark Triad. The good / better / best order is the recommendation list's ranking, not a finding of this library.",
    items: [
      {
        rank: "good",
        title: "The Laws of Human Nature",
        author: "Robert Greene",
        slug: "greene-laws-human-nature-2018",
        related: [],
      },
      {
        rank: "better",
        title: "The Confidence Game",
        author: "Maria Konnikova",
        slug: "konnikova-confidence-game-2016",
        related: [],
      },
      {
        rank: "best",
        title: "The Dark Triad of Personality",
        author: "Minna Lyons",
        slug: "lyons-dark-triad-2019",
        related: ["paulhus-williams-2002"],
      },
    ],
  },
  {
    id: "mind-control",
    title: "Mind Control",
    blurb:
      "Persuasion, propaganda, and thought reform. Cialdini's Influence already sits in this library and is linked here rather than filed again.",
    items: [
      {
        rank: "good",
        title: "Influence: The Psychology of Persuasion",
        author: "Robert B. Cialdini",
        slug: "cialdini-influence-1984",
        related: [
          "cialdini-six-principles",
          "robert-b-cialdini",
          "cialdini-influence-2009",
          "cialdini-influence-2021",
        ],
      },
      {
        rank: "better",
        title: "Propaganda",
        author: "Edward Bernays",
        slug: "bernays-propaganda-1928",
        related: [],
      },
      {
        rank: "best",
        title: "Thought Reform and the Psychology of Totalism",
        author: "Robert Jay Lifton",
        slug: "lifton-thought-reform-1961",
        related: [],
      },
    ],
  },
  {
    id: "critical-thinking",
    title: "Critical Thinking",
    blurb:
      "Scientific defense against credulity, scout-style truth seeking, and the uses of reason. Chapter claims stay off these cards unless a source note opened the text.",
    items: [
      {
        rank: "good",
        title: "The Demon-Haunted World",
        author: "Carl Sagan",
        slug: "sagan-demon-haunted-world-1996",
        related: [],
      },
      {
        rank: "better",
        title: "The Scout Mindset",
        author: "Julia Galef",
        slug: "galef-scout-mindset-2021",
        related: [],
      },
      {
        rank: "best",
        title: "The Enigma of Reason",
        author: "Hugo Mercier and Dan Sperber",
        slug: "mercier-sperber-enigma-2017",
        related: [],
      },
    ],
  },
  {
    id: "decision-making",
    title: "Decision Making",
    blurb:
      "Judgment under uncertainty, thinking in bets, and expert decisions in the field. Kahneman and Tversky pages already in the library are linked from the first card.",
    items: [
      {
        rank: "good",
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        slug: "kahneman-thinking-fast-slow-2011",
        related: [
          "tversky-kahneman-1974",
          "anchoring-1974",
          "amos-tversky-daniel-kahneman",
          "many-labs-anchoring-currency-2014",
        ],
      },
      {
        rank: "better",
        title: "Thinking in Bets",
        author: "Annie Duke",
        slug: "duke-thinking-in-bets-2018",
        related: [],
      },
      {
        rank: "best",
        title: "Sources of Power",
        author: "Gary Klein",
        slug: "klein-sources-of-power-1998",
        related: [],
      },
    ],
  },
  {
    id: "strategy-and-power",
    title: "Strategy and power books",
    ranked: false,
    blurb:
      "Read these books to recognize and understand the tactics they describe. Existing Prince, Gracián, and Art of War pages are linked here rather than filed again.",
    items: [
      {
        title: "The 48 Laws of Power",
        author: "Robert Greene",
        slug: "greene-48-laws-of-power",
        related: ["greene-laws-human-nature-2018"],
      },
      {
        title: "The Prince",
        author: "Niccolò Machiavelli",
        slug: "princely-faith",
        related: ["gutenberg-prince-1232", "niccolo-machiavelli"],
      },
      {
        title: "The Art of Worldly Wisdom",
        author: "Baltasar Gracián",
        slug: "jacobs-concealment",
        related: ["jacobs-art-of-worldly-wisdom-1904", "baltasar-gracian"],
      },
      {
        title: "The Art of War",
        author: "Sun Tzu",
        slug: "deception-giles-chapter-i",
        related: ["giles-art-of-war-132", "sun-tzu"],
      },
    ],
  },
];

const READING_PATHS = [
  {
    id: "principle",
    title: "The Principle",
    blurb:
      "Named rules and lists as the opened texts print them: faith and appearance, concealment, deception, six influence principles, and the bases of social power.",
    slugs: [
      "princely-faith",
      "jacobs-concealment",
      "deception-giles-chapter-i",
      "cialdini-six-principles",
      "french-raven-five-bases",
    ],
  },
  {
    id: "mechanism",
    title: "The Mechanism",
    blurb:
      "How the opened papers say a judgment, a majority, an order, or a role moves a person: anchoring, conformity, obedience, and contested prison-role claims.",
    slugs: [
      "anchoring-1974",
      "asch-majority-errors-1956",
      "milgram-obedience-1963",
      "spe-archive-leadership-2019",
      "ego-depletion-rrr-2015",
      "many-labs-anchoring-currency-2014",
    ],
  },
  {
    id: "case",
    title: "The Historical / Real-World Case",
    blurb:
      "Locators, counts, and documentary contrasts from the opened files: the Ems press text, the 1981 tournament, and the experiments the brief names.",
    slugs: [
      "ems-dispatch-omissions",
      "tit-for-tat-1981",
      "princely-faith",
      "milgram-obedience-1963",
      "asch-majority-errors-1956",
      "spe-archive-leadership-2019",
    ],
  },
  {
    id: "defense",
    title: "The Defense",
    blurb:
      "What the opened inoculation and prebunking papers actually report, including the limits those papers state, and the corrections page that records site matches.",
    slugs: [
      "mcguire-inoculation-1961",
      "bad-news-prebunking",
      "ems-dispatch-omissions",
      "site-corrections",
    ],
  },
];

function fail(message) {
  console.error("build failed: " + message);
  process.exit(1);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rmDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) rmDir(full);
    else fs.unlinkSync(full);
  }
  fs.rmdirSync(dir);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function stripMarkdown(text) {
  return String(text)
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseIndexSummaries(markdown) {
  const summaries = {};
  const lineRe = /^- \[\[([^\]]+)\]\]\s+[—-]\s+(.+)$/;
  for (const line of markdown.split(/\r?\n/)) {
    const match = line.match(lineRe);
    if (match) summaries[match[1]] = match[2].trim();
  }
  return summaries;
}

function extractStatus(markdown) {
  const live = markdown.match(/^Live status:\s*(.+)$/m);
  if (live) return live[1].trim();
  const status = markdown.match(/Status:\s*([A-Z-]+)/);
  if (status) return status[1];
  if (/\bCONTESTED\b/.test(markdown) && /\bKEEP\b/.test(markdown)) return "KEEP, with CONTESTED passages";
  if (/\bKEEP\b/.test(markdown)) return "KEEP";
  return "";
}

function shortStatus(status) {
  const value = String(status || "");
  if (/CONTESTED/i.test(value)) return "CONTESTED";
  if (/KEEP/i.test(value)) return "KEEP";
  if (/DROP/i.test(value)) return "DROP";
  return value.split(/[.,]/)[0].trim();
}

function extractTitle(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function collectWikiLinks(markdown) {
  const links = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let match;
  while ((match = re.exec(markdown))) {
    if (!links.includes(match[1])) links.push(match[1]);
  }
  return links;
}

function renderInline(text, slugMap) {
  const codes = [];
  let work = String(text).replace(/`([^`]+)`/g, function (_, code) {
    codes.push(code);
    return "\u0000CODE" + (codes.length - 1) + "\u0000";
  });

  work = escapeHtml(work);

  work = work.replace(/\[\[([^\]]+)\]\]/g, function (_, slug) {
    const target = slugMap[slug];
    if (!target) {
      return '<span class="unresolved">[[' + escapeHtml(slug) + "]]</span>";
    }
    return (
      '<a class="wiki-link" href="' +
      escapeHtml(target.route) +
      '">' +
      escapeHtml(target.title) +
      "</a>"
    );
  });

  work = work.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, function (_, label, href) {
    return (
      '<a href="' +
      href +
      '" rel="noopener noreferrer">' +
      label +
      "</a>"
    );
  });

  work = work.replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g, function (_, lead, url) {
    const clean = url.replace(/[),.;]+$/, "");
    const trail = url.slice(clean.length);
    return (
      lead +
      '<a href="' +
      clean +
      '" rel="noopener noreferrer">' +
      clean +
      "</a>" +
      trail
    );
  });

  work = work.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  work = work.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

  work = work.replace(/\u0000CODE(\d+)\u0000/g, function (_, index) {
    return "<code>" + escapeHtml(codes[Number(index)]) + "</code>";
  });

  return work;
}

function isTableDivider(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|")) row = row.slice(0, -1);
  return row.split("|").map(function (cell) {
    return cell.trim();
  });
}

function renderMarkdown(markdown, slugMap) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  const usedIds = {};

  function uniqueId(base) {
    let id = base || "section";
    let n = 2;
    while (usedIds[id]) {
      id = base + "-" + n;
      n += 1;
    }
    usedIds[id] = true;
    return id;
  }

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = uniqueId(slugifyHeading(stripMarkdown(text)));
      html.push(
        "<h" +
          level +
          ' id="' +
          id +
          '">' +
          renderInline(text, slugMap) +
          "</h" +
          level +
          ">"
      );
      i += 1;
      continue;
    }

    if (/^\s*---+\s*$/.test(line) || /^\s*\*\*\*+\s*$/.test(line)) {
      html.push("<hr>");
      i += 1;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      html.push("<blockquote><p>" + renderInline(quote.join(" "), slugMap) + "</p></blockquote>");
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      let table = '<div class="table-wrap"><table><thead><tr>';
      headers.forEach(function (cell) {
        table += "<th>" + renderInline(cell, slugMap) + "</th>";
      });
      table += "</tr></thead><tbody>";
      rows.forEach(function (row) {
        table += "<tr>";
        headers.forEach(function (_, idx) {
          table += "<td>" + renderInline(row[idx] || "", slugMap) + "</td>";
        });
        table += "</tr>";
      });
      table += "</tbody></table></div>";
      html.push(table);
      continue;
    }

    const ul = line.match(/^\s*[-*]\s+(.+)$/);
    const ol = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ul || ol) {
      const ordered = Boolean(ol);
      const items = [];
      while (i < lines.length) {
        const item = ordered
          ? lines[i].match(/^\s*\d+\.\s+(.+)$/)
          : lines[i].match(/^\s*[-*]\s+(.+)$/);
        if (!item) break;
        items.push(item[1]);
        i += 1;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(
        "<" +
          tag +
          ">" +
          items
            .map(function (item) {
              return "<li>" + renderInline(item, slugMap) + "</li>";
            })
            .join("") +
          "</" +
          tag +
          ">"
      );
      continue;
    }

    const para = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*>/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*---+\s*$/.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1]))
    ) {
      para.push(lines[i]);
      i += 1;
    }
    if (para.length > 1 && para.every(function (entry) { return /^\d{4}-\d{2}-\d{2} /.test(entry); })) {
      html.push(
        '<ol class="log-list">' +
          para
            .map(function (entry) {
              return "<li>" + renderInline(entry, slugMap) + "</li>";
            })
            .join("") +
          "</ol>"
      );
    } else {
      html.push("<p>" + renderInline(para.join(" "), slugMap) + "</p>");
    }
  }

  return html.join("\n");
}

function paragraphsOf(markdown) {
  return markdown
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map(function (block) {
      return block.trim();
    })
    .filter(Boolean);
}

function isMetaBlock(block) {
  return /^(URL opened:|Publisher URL|SHA-256|Bytes:|Date:|Catalog:|DOI |The file prints:|Locator:)/.test(block) ||
    (/SHA-256/.test(block) && /https?:\/\//.test(block) && block.length < 500);
}

function isSupersededNoise(block) {
  return (
    /^SUPERSEDED\b/.test(block) ||
    /not a `KEEP`/.test(block) ||
    /remain `DROP`/.test(block) ||
    /questions are `DROP`/.test(block) ||
    /Both questions are `DROP`/.test(block) ||
    /The DROP below/.test(block) ||
    /raw-gap/.test(block) ||
    /not a KEEP/i.test(block) ||
    /not KEEP/.test(block) ||
    /HTTP 401/.test(block) ||
    /HTTP 403/.test(block)
  );
}

function isLimitBlock(block) {
  return /^KEEP as a limit/i.test(block) || /^KEEP as a negative/i.test(block) || /^KEEP as a label/i.test(block);
}

function usableBlocks(markdown) {
  return paragraphsOf(markdown).filter(function (block) {
    return !block.startsWith("#") && !isMetaBlock(block) && !/^Live status:/.test(block);
  });
}

function lastMatchingParagraph(markdown, testers) {
  const blocks = usableBlocks(markdown);
  for (let t = 0; t < testers.length; t += 1) {
    for (let i = blocks.length - 1; i >= 0; i -= 1) {
      if (testers[t](blocks[i])) return blocks[i];
    }
  }
  return "";
}

function firstMatchingParagraph(markdown, testers) {
  const blocks = usableBlocks(markdown);
  for (let t = 0; t < testers.length; t += 1) {
    for (let i = 0; i < blocks.length; i += 1) {
      if (testers[t](blocks[i])) return blocks[i];
    }
  }
  return "";
}

function collectSection(markdown, headingTest) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const collected = [];
  let active = false;
  for (let i = 0; i < lines.length; i += 1) {
    const heading = lines[i].match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      if (active && heading[1].length <= 2) break;
      active = headingTest(heading[2]);
      continue;
    }
    if (active) collected.push(lines[i]);
  }
  return collected.join("\n").trim();
}

function clipText(text, max) {
  const clean = stripMarkdown(text);
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

function buildReadingFrame(page, pagesBySlug) {
  const linkedSources = page.links
    .map(function (slug) {
      return pagesBySlug[slug];
    })
    .filter(function (item) {
      return item && item.type === "source";
    });

  const superseding = collectSection(page.markdown, function (title) {
    return /superseding keep|factor strings read/i.test(title);
  });
  const principleSource =
    firstMatchingParagraph(superseding || "", [
      function (block) {
        return /\bKEEP\b/.test(block) && !isSupersededNoise(block) && !isLimitBlock(block);
      },
    ]) ||
    firstMatchingParagraph(page.markdown, [
      function (block) {
        return /^KEEP\b/.test(block) && !isSupersededNoise(block) && !isLimitBlock(block);
      },
      function (block) {
        return /\bKEEP\b/.test(block) && !isSupersededNoise(block) && !isLimitBlock(block);
      },
    ]) ||
    page.summary;

  const mechanismBits = [];
  linkedSources.forEach(function (source) {
    const procedure = collectSection(source.markdown, function (title) {
      return /procedure|what the article|what this manuscript|what the file states/i.test(title);
    });
    const keep = lastMatchingParagraph(procedure || source.markdown, [
      function (block) {
        return /^KEEP\b/.test(block) && !isSupersededNoise(block) && !isLimitBlock(block);
      },
      function (block) {
        return /\bKEEP\b/.test(block) && !isSupersededNoise(block) && !isLimitBlock(block);
      },
    ]);
    if (keep) {
      mechanismBits.push({
        slug: source.slug,
        title: source.title,
        route: source.route,
        text: clipText(keep, 520),
      });
    }
  });
  if (!mechanismBits.length) {
    const own = firstMatchingParagraph(page.markdown, [
      function (block) {
        return /\bKEEP\b/.test(block) && !isSupersededNoise(block) && /defined|based on|says|prints|reports|lists/i.test(block);
      },
    ]);
    if (own) {
      mechanismBits.push({
        slug: page.slug,
        title: page.title,
        route: page.route,
        text: clipText(own, 520),
      });
    }
  }

  const caseBits = [];
  const casePool = [page].concat(linkedSources);
  casePool.forEach(function (item) {
    const locator = lastMatchingParagraph(item.markdown, [
      function (block) {
        return /\bKEEP\b/.test(block) && !isSupersededNoise(block) && /printed page|lines \d|Table \d|Chapter |page \d/i.test(block);
      },
      function (block) {
        return /\bKEEP\b/.test(block) && /\b\d+(\.\d+)?\b/.test(block) && !isSupersededNoise(block);
      },
    ]);
    if (locator) {
      caseBits.push({
        slug: item.slug,
        title: item.title,
        route: item.route,
        text: clipText(locator, 520),
      });
    }
  });

  const defenseBits = [];
  casePool.forEach(function (item) {
    const limit = collectSection(item.markdown, function (title) {
      return /limit/i.test(title);
    });
    const chosen =
      lastMatchingParagraph(limit, [
        function (block) {
          return block.length > 40;
        },
      ]) ||
      lastMatchingParagraph(item.markdown, [
        function (block) {
          return /^CONTESTED\b/.test(block);
        },
        function (block) {
          return /Countercheck/.test(block);
        },
        function (block) {
          return /no randomized|unwarranted|hardly any immunizing|does not title|not KEEP and not DROP/i.test(block);
        },
      ]);
    if (chosen && !/^See /.test(chosen) && chosen.length > 40) {
      defenseBits.push({
        slug: item.slug,
        title: item.title,
        route: item.route,
        text: clipText(chosen, 520),
      });
    }
  });

  const corrections = pagesBySlug["site-corrections"];
  if (corrections) {
    const keys = [page.slug].concat(page.links);
    const mentions = usableBlocks(corrections.markdown).filter(function (block) {
      return keys.some(function (key) {
        return block.indexOf("[[" + key + "]]") !== -1 || block.indexOf(key) !== -1;
      });
    });
    const mention = mentions.length ? mentions[mentions.length - 1] : "";
    if (mention && !isSupersededNoise(mention)) {
      defenseBits.push({
        slug: corrections.slug,
        title: corrections.title,
        route: corrections.route,
        text: clipText(mention, 520),
      });
    }
  }

  return {
    principle: {
      text: clipText(principleSource, 640),
      route: page.route,
      title: page.title,
    },
    mechanism: mechanismBits.slice(0, 3),
    caseStudy: caseBits.slice(0, 3),
    defense: defenseBits.slice(0, 3),
  };
}

function copyFile(from, to) {
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
}

function assertAllowlist() {
  if (SOURCE_FILES.length !== 38) fail("expected 38 source files in the allowlist");
  if (ENTITY_FILES.length !== 18) fail("expected 18 entity files in the allowlist");
  if (CONCEPT_FILES.length !== 15) fail("expected 15 concept files in the allowlist");

  ALLOWLIST.forEach(function (entry) {
    const full = path.join(ROOT, entry.rel);
    if (!fs.existsSync(full)) fail("allowlisted file missing: " + entry.rel);
  });

  SITE_ASSETS.forEach(function (rel) {
    const full = path.join(SITE_SRC, rel);
    if (!fs.existsSync(full)) fail("site asset missing: site/" + rel);
  });
}

function build() {
  assertAllowlist();
  rmDir(OUT);
  ensureDir(OUT);
  ensureDir(path.join(OUT, "assets"));
  ensureDir(path.join(OUT, "data"));

  const rawPages = ALLOWLIST.map(function (entry) {
    const markdown = fs.readFileSync(path.join(ROOT, entry.rel), "utf8");
    return {
      rel: entry.rel,
      type: entry.type,
      slug: entry.slug,
      route: entry.route,
      markdown: markdown,
      title: extractTitle(markdown, entry.slug),
      status: extractStatus(markdown),
      links: collectWikiLinks(markdown),
    };
  });

  const indexPage = rawPages.find(function (page) {
    return page.slug === "index";
  });
  const summaries = parseIndexSummaries(indexPage.markdown);

  const slugMap = {};
  rawPages.forEach(function (page) {
    slugMap[page.slug] = { route: page.route, title: page.title, type: page.type };
  });

  const unresolved = [];
  rawPages.forEach(function (page) {
    page.links.forEach(function (slug) {
      if (!slugMap[slug]) unresolved.push(page.slug + " -> " + slug);
    });
  });
  if (unresolved.length) fail("unresolved wiki links: " + unresolved.join(", "));

  const pages = rawPages.map(function (page) {
    const summary = stripMarkdown(summaries[page.slug] || clipText(page.markdown.split("\n").slice(1).join(" "), 220));
    return {
      rel: page.rel,
      type: page.type,
      slug: page.slug,
      route: page.route,
      title: page.title,
      status: page.status,
      summary: summary,
      links: page.links,
      markdown: page.markdown,
      html: renderMarkdown(page.markdown, slugMap),
      text: stripMarkdown(page.markdown),
    };
  });

  const pagesBySlug = {};
  pages.forEach(function (page) {
    pagesBySlug[page.slug] = page;
  });

  pages.forEach(function (page) {
    if (page.type === "concept") {
      page.reading = buildReadingFrame(page, pagesBySlug);
    }
  });

  const publicPages = pages.map(function (page) {
    return {
      type: page.type,
      slug: page.slug,
      route: page.route,
      title: page.title,
      status: page.status,
      statusShort: shortStatus(page.status),
      summary: page.summary,
      links: page.links,
      html: page.html,
      text: page.text,
      reading: page.reading || null,
    };
  });

  const library = {
    title: "Architecture of Influence",
    generatedFrom: "research/",
    counts: {
      sources: pages.filter(function (page) { return page.type === "source"; }).length,
      entities: pages.filter(function (page) { return page.type === "entity"; }).length,
      concepts: pages.filter(function (page) { return page.type === "concept"; }).length,
      syntheses: pages.filter(function (page) { return page.type === "synthesis"; }).length,
      pages: pages.length,
    },
    paths: READING_PATHS.map(function (pathDef) {
      return {
        id: pathDef.id,
        title: pathDef.title,
        blurb: pathDef.blurb,
        items: pathDef.slugs.map(function (slug) {
          const page = pagesBySlug[slug];
          if (!page) fail("reading path references missing slug: " + slug);
          return {
            slug: page.slug,
            title: page.title,
            route: page.route,
            type: page.type,
            summary: page.summary,
            status: page.status,
          };
        }),
      };
    }),
    shelves: SHELVES.map(function (shelf) {
      return {
        id: shelf.id,
        title: shelf.title,
        blurb: shelf.blurb,
        ranked: shelf.ranked !== false,
        route: "#/shelves/" + shelf.id,
        items: shelf.items.map(function (item) {
          const page = pagesBySlug[item.slug];
          if (!page) fail("shelf references missing slug: " + item.slug);
          const related = (item.related || []).map(function (slug) {
            const linked = pagesBySlug[slug];
            if (!linked) fail("shelf related slug missing: " + slug);
            return { slug: linked.slug, title: linked.title, route: linked.route };
          });
          return {
            rank: item.rank || "",
            title: item.title,
            author: item.author,
            slug: page.slug,
            route: page.route,
            summary: page.summary,
            status: page.status,
            related: related,
          };
        }),
      };
    }),
    pages: publicPages,
  };

  if (library.counts.sources !== 38) fail("compiled source count is " + library.counts.sources);
  if (library.counts.entities !== 18) fail("compiled entity count is " + library.counts.entities);
  if (library.counts.concepts !== 15) fail("compiled concept count is " + library.counts.concepts);
  if (library.counts.syntheses !== 2) fail("compiled synthesis count is " + library.counts.syntheses);
  if (!library.shelves || library.shelves.length !== 5) fail("expected 5 topic shelves");
  library.shelves.forEach(function (shelf) {
    if (shelf.ranked) {
      if (!shelf.items || shelf.items.length !== 3) fail("shelf " + shelf.id + " must have three ranked books");
      const ranks = shelf.items.map(function (item) { return item.rank; }).join(",");
      if (ranks !== "good,better,best") fail("shelf " + shelf.id + " ranks are " + ranks);
    } else if (!shelf.items || shelf.items.length < 3) {
      fail("unranked shelf " + shelf.id + " must list its books");
    }
  });

  fs.writeFileSync(path.join(OUT, "data", "library.json"), JSON.stringify(library));
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

  SITE_ASSETS.forEach(function (rel) {
    copyFile(path.join(SITE_SRC, rel), path.join(OUT, rel));
  });

  const indexHtml = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  if (!indexHtml.includes('href="./assets/site.css"')) fail("index.html is missing relative stylesheet path");
  if (!indexHtml.includes('src="./assets/site.js"')) fail("index.html is missing relative script path");
  if (/href="\//.test(indexHtml) || /src="\//.test(indexHtml)) {
    fail("index.html contains a root-absolute asset path");
  }

  console.log(
    "built _site with " +
      library.counts.pages +
      " pages (" +
      library.counts.sources +
      " sources, " +
      library.counts.entities +
      " entities, " +
      library.counts.concepts +
      " concepts, " +
      library.counts.syntheses +
      " synthesis)"
  );
}

build();
