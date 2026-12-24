/* soneralbayrak.com — main.js
   Everything here is progressive enhancement: each page is complete without it.
   1. The running head shows the current section while scrolling.
   2. The contents list marks the current section.
   3. Links to files open in a new tab.
   4. Collapsed archives are expanded before printing.
   5. A theme toggle lets the reader choose light or dark instead of following
      the system setting.
   6. Turkish text is hyphenated in browsers that cannot do it themselves.

   Grown from the teaching page's script. It now serves every page: the
   running head is always visible (it no longer hides over the title block)
   and its resting text comes from the page rather than being the word
   "Teaching", section numbers are counted here the same way the stylesheet
   counts them (they are no longer typed into the headings), a Markdown
   page whose headings are not wrapped in <section> works too, the theme
   toggle sits in the running head, and its label follows the page's
   language. */
(function () {
  "use strict";

  var tools = document.querySelector(".running-head .tools") || document.querySelector(".running-head .inner");
  var mark  = document.getElementById("mark");
  var main  = document.querySelector("main");
  var lang  = (document.documentElement.lang || "en").slice(0, 2);
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));

  /* The text the running head shows above the first section: whatever the
     page put in the mark (its title, or nothing on the homepage). */
  var restingMark = mark ? mark.textContent : "";

  /* Section numbers, by the stylesheet's rule: an <h2> directly in <main> or
     in a <section> directly in <main> starts a section; an <h3> in such a
     section or directly in <main> starts a subsection. */
  function closest(el, selector) {
    while (el && el.nodeType === 1) {
      if (el.matches(selector)) return el;
      el = el.parentNode;
    }
    return null;
  }
  function isNumbered(h) {
    if (!main) return false;
    var parent = h.parentNode;
    if (h.tagName === "H2") {
      return parent === main || (parent.tagName === "SECTION" && parent.parentNode === main);
    }
    if (h.tagName === "H3") {
      return parent === main || !!closest(h, "main > section");
    }
    return false;
  }
  var numbers = {};                /* heading element -> "3" or "3.1", by index */
  var headings = main ? Array.prototype.slice.call(main.querySelectorAll("h2, h3")) : [];
  (function () {
    var section = 0, subsection = 0;
    headings.forEach(function (h, i) {
      if (!isNumbered(h)) return;
      if (h.tagName === "H2") { section += 1; subsection = 0; numbers[i] = String(section); }
      else { subsection += 1; numbers[i] = section + "." + subsection; }
    });
  })();
  function numberOf(h) { return numbers[headings.indexOf(h)] || ""; }

  /* Scroll targets, in document order: sections and articles that carry an
     id, or — on a page without them, such as one written in Markdown — the
     headings themselves. Each gets the label the running head will show. */
  var targets = Array.prototype.slice.call(
    document.querySelectorAll("main section[id], main article[id]")
  );
  if (!targets.length) {
    targets = Array.prototype.slice.call(document.querySelectorAll("main h2[id], main h3[id]"));
  }
  targets = targets.map(function (el) {
    var h = (el.tagName === "H2" || el.tagName === "H3") ? el : el.querySelector("h2, h3");
    var text = h ? h.textContent.trim() : (el.getAttribute("aria-label") || "");
    var num = h ? numberOf(h) : "";
    return { el: el, id: el.id, label: num ? num + "\u2003" + text : text };
  });

  /* 1 & 2. Current section, computed from scroll position. */
  var ticking = false;
  function currentTarget() {
    var line = 0.3 * window.innerHeight;  /* the reading line */
    var current = null;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].el.getBoundingClientRect().top <= line) current = targets[i];
    }
    return current;
  }
  function update() {
    ticking = false;
    var cur = currentTarget();
    if (mark) mark.textContent = cur ? cur.label : restingMark;
    tocLinks.forEach(function (a) {
      a.classList.toggle("active", !!cur && a.getAttribute("href") === "#" + cur.id);
    });
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  /* 3. Files open in a new tab; the page stays where the reader left it. */
  Array.prototype.forEach.call(
    document.querySelectorAll("a[href$='.pdf'], a[href$='.zip'], a[href$='.png'], a[href$='.jpg']"),
    function (a) { a.target = "_blank"; a.rel = "noopener"; }
  );

  /* 4. Print the whole document, archives included. */
  window.addEventListener("beforeprint", function () {
    Array.prototype.forEach.call(document.querySelectorAll("details"), function (d) { d.open = true; });
  });

  /* 5. Theme toggle.
     The page follows the system setting until the reader picks a theme. A pick
     sets data-theme on <html> (the stylesheet keys its palette on it) and is
     kept in localStorage under "theme", where the inline script in <head>
     reads it before the first paint. Picking the theme the system already
     shows removes the stored choice, so the page goes back to following the
     system rather than being pinned to one theme for good. The choice is
     shared by every page of the site: same origin, same key. */
  var labels = {
    en: { light: "Switch to light theme", dark: "Switch to dark theme" },
    tr: { light: "Açık temaya geç",       dark: "Koyu temaya geç" }
  };
  var label  = labels[lang] || labels.en;
  var root   = document.documentElement;
  var system = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function systemTheme()  { return system && system.matches ? "dark" : "light"; }
  function currentTheme() { return root.getAttribute("data-theme") || systemTheme(); }
  function storedTheme()  {
    try { var t = localStorage.getItem("theme"); return t === "light" || t === "dark" ? t : null; }
    catch (e) { return null; }
  }
  function storeTheme(t)  {
    try { if (t) localStorage.setItem("theme", t); else localStorage.removeItem("theme"); } catch (e) {}
  }
  function applyTheme(t) {            /* t: "light", "dark", or null to follow the system */
    if (t) root.setAttribute("data-theme", t); else root.removeAttribute("data-theme");
    var next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", label[next]);
    toggle.title = label[next];
  }

  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "theme-toggle";
  toggle.innerHTML =
    '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M10 2.75A7.25 7.25 0 0 0 10 17.25Z" fill="currentColor"/>' +
    '</svg>';
  /* Last in the running head, after the language pair, so it comes last in the tab order. */
  if (tools) tools.appendChild(toggle);
  else document.body.insertBefore(toggle, document.body.firstChild);

  toggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var choice = next === systemTheme() ? null : next;
    storeTheme(choice);
    applyTheme(choice);
  });
  /* The system setting changed: the palette follows by itself when no theme
     is chosen; the button's label needs updating either way. */
  if (system) {
    if (system.addEventListener) system.addEventListener("change", function () { applyTheme(storedTheme()); });
    else if (system.addListener) system.addListener(function () { applyTheme(storedTheme()); });
  }
  /* Chosen in another tab: follow it here too. */
  window.addEventListener("storage", function (e) {
    if (e.key === "theme" || e.key === null) applyTheme(storedTheme());
  });
  applyTheme(storedTheme());

  /* 6. Turkish hyphenation.
     The stylesheet justifies paragraphs and asks the browser to hyphenate
     them (hyphens: auto). Chrome and Edge have no Turkish hyphenation
     dictionary, so there the Turkish pages were justified without a single
     word break, and the lines came out loose. Turkish syllables follow a
     rule, though: a syllable break falls before every consonant that is
     followed by a vowel (öğ-re-ne-bi-le-ce-ği-mi-ze). This part writes soft
     hyphens (U+00AD) at those places. A soft hyphen is invisible; it only
     tells the browser "you may break here", and a hyphen is drawn if it does.

     - It runs on Turkish pages only, and only if the browser does not
       hyphenate Turkish by itself (Firefox and Safari do; they are left alone).
     - It treats only what the stylesheet justifies: p, dd and .icons li
       inside <main>. Headings, tables, captions, the [web] tags and
       mathematics are not touched.
     - A word is left whole if it is shorter than five letters, has a capital
       letter (names, acronyms, the first word of a sentence), has q, w or x
       (not Turkish), or is in `foreignWords` below. Add a foreign word there
       if you see it broken badly, or wrap a longer passage in
       <span lang="en">…</span>: anything marked as another language is skipped.
     - At least two letters stay on each side of a break (`minBefore` and
       `minAfter` below; set them to 3 for fewer two-letter fragments at the
       cost of slightly looser lines).
     - Copying text from the page gives the text without the soft hyphens. */
  (function () {
    if (lang !== "tr" || !main || !document.createTreeWalker) return;

    var foreignWords = { bootstrap: 1, constructivism: 1 };
    var minBefore = 2, minAfter = 2;

    /* Does the browser hyphenate Turkish itself? A long word in a narrow,
       invisible box: if it wraps onto a second line, it does. */
    function hyphenatesNatively() {
      var probe = document.createElement("div");
      probe.lang = "tr";
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText =
        "position:absolute;left:-9999px;top:0;visibility:hidden;width:5em;" +
        "font:16px/20px serif;white-space:normal;word-break:normal;overflow-wrap:normal;" +
        "-webkit-hyphens:auto;hyphens:auto;";
      probe.textContent = "değerlendirilmesinden";
      document.body.appendChild(probe);
      var wrapped = probe.offsetHeight > 30;
      document.body.removeChild(probe);
      return wrapped;
    }
    if (hyphenatesNatively()) return;

    var SHY = "\u00AD";
    var VOWELS = "aeıioöuüâîû";
    var LETTERS = /[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]+/g;
    function isVowel(ch) { return VOWELS.indexOf(ch) !== -1; }

    function hyphenateWord(word) {
      if (word.length < 5) return word;
      if (word !== word.toLocaleLowerCase("tr")) return word;     /* a capital somewhere */
      if (/[qwx]/.test(word) || foreignWords.hasOwnProperty(word)) return word;
      var out = "", seenVowel = false;
      for (var i = 0; i < word.length; i++) {
        var ch = word.charAt(i);
        if (i >= minBefore && i <= word.length - minAfter && seenVowel &&
            !isVowel(ch) && isVowel(word.charAt(i + 1))) out += SHY;
        out += ch;
        if (isVowel(ch)) seenVowel = true;
      }
      return out;
    }

    /* Mathematics is still TeX source in the text when this runs (KaTeX
       renders it later), so \(…\), \[…\] and $$…$$ are passed through as
       they are. So is anything that looks like an address, a file name or
       a number. */
    var MATH = /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$)/;
    var NOT_PROSE = /[@\/\\_0-9\u00AD]|\.[A-Za-z0-9ÇĞİÖŞÜçğıöşü]/;
    function hyphenateText(text) {
      return text.split(MATH).map(function (part, i) {
        if (i % 2) return part;                                    /* a piece of mathematics */
        return part.replace(/\S+/g, function (token) {
          return NOT_PROSE.test(token) ? token : token.replace(LETTERS, hyphenateWord);
        });
      }).join("");
    }

    var SKIP = ".ft, .katex, code, pre, kbd, samp, script, style, svg, math, a[href^='mailto:']";
    function isSkipped(node, root) {
      for (var el = node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
        if (el.matches(SKIP)) return true;
        var l = el.getAttribute("lang");
        if (l && l.slice(0, 2).toLowerCase() !== "tr") return true;
        if (el === root) break;
      }
      return false;
    }

    var changed = false;
    Array.prototype.forEach.call(main.querySelectorAll("p, dd, .icons li"), function (root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      var nodes = [], node;
      while ((node = walker.nextNode())) nodes.push(node);
      nodes.forEach(function (n) {
        if (isSkipped(n, root)) return;
        var text = hyphenateText(n.nodeValue);
        if (text !== n.nodeValue) { n.nodeValue = text; changed = true; }
      });
    });
    if (!changed) return;

    /* Copying: hand over the selection without the soft hyphens. */
    document.addEventListener("copy", function (e) {
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || !e.clipboardData) return;
      var text = sel.toString();
      if (text.indexOf(SHY) === -1) return;
      var box = document.createElement("div");
      for (var i = 0; i < sel.rangeCount; i++) box.appendChild(sel.getRangeAt(i).cloneContents());
      e.clipboardData.setData("text/plain", text.split(SHY).join(""));
      e.clipboardData.setData("text/html", box.innerHTML.split(SHY).join(""));
      e.preventDefault();
    });
  })();
})();