const manual = document.querySelector("main article");
const guideMenu = document.getElementById("guide-menu");
const imageDialog = document.getElementById("image-dialog");
const searchDialog = document.getElementById("search-dialog");

if (guideMenu) {
  const narrow = window.matchMedia("(max-width: 760px)");
  const topicFilter = guideMenu.querySelector(".topic-filter");
  const filterInput = topicFilter.querySelector("input");
  const filterStatus = topicFilter.querySelector(".topic-status");
  const topicLinks = [...guideMenu.querySelectorAll("nav a")];

  function syncMenu() {
    guideMenu.open = !narrow.matches;
  }

  syncMenu();
  narrow.addEventListener("change", syncMenu);
  guideMenu.addEventListener("click", event => {
    if (narrow.matches && event.target.closest("nav a")) guideMenu.open = false;
  });

  topicFilter.hidden = false;
  filterInput.addEventListener("input", () => {
    const query = filterInput.value.trim().toLowerCase();
    for (const link of topicLinks) {
      link.hidden = !link.textContent.toLowerCase().includes(query);
    }
    filterStatus.hidden = topicLinks.some(link => !link.hidden);
  });
}

function openFaqAnswer(hash) {
  const answer = document.getElementById(hash.slice(1));
  if (answer?.matches(".faq summary")) answer.parentElement.open = true;
}

openFaqAnswer(location.hash);
window.addEventListener("hashchange", () => openFaqAnswer(location.hash));

if (searchDialog.showModal) {
  const searchButton = document.querySelector("[data-open-search]");
  const searchBox = document.getElementById("search-box");
  const results = document.getElementById("search-results");
  const status = document.getElementById("search-status");
  const localEntries = indexArticle(manual);
  let remoteEntries;
  let loading = false;

  function indexArticle(article, pageUrl) {
    const headings = [...article.querySelectorAll("h1[id], h2[id], h3[id], .faq summary[id]")];
    return headings.map(heading => {
      let text;
      if (heading.matches("h3")) {
        text = heading.nextElementSibling?.textContent || "";
      } else {
        const group = heading.closest("details, section") || heading.parentElement;
        text = [...group.querySelectorAll("p, li, summary, .callout")].map(node => node.textContent).join(" ");
      }
      return {
        title: heading.textContent.trim(),
        text: text.trim().replace(/\s+/g, " "),
        href: (pageUrl || "") + "#" + heading.id,
      };
    });
  }

  function excerpt(text, query) {
    const offset = query ? text.toLowerCase().indexOf(query.split(/\s+/)[0]) : 0;
    const start = Math.max(0, offset - 25);
    const end = start + 125;
    return (start ? "…" : "") + text.slice(start, end).trim() + (end < text.length ? "…" : "");
  }

  function renderResults() {
    const query = searchBox.value.trim().toLowerCase();
    const terms = query ? query.split(/\s+/) : [];
    const matches = [...localEntries, ...(remoteEntries || [])]
      .map(entry => {
        const title = entry.title.toLowerCase();
        const text = title + " " + entry.text.toLowerCase();
        const score = Number(title.includes(query)) * 4 + terms.filter(term => title.includes(term)).length;
        return { ...entry, score, matches: terms.every(term => text.includes(term)) };
      })
      .filter(entry => entry.matches)
      .sort((left, right) => right.score - left.score);

    const priorFocus = results.contains(document.activeElement) ? document.activeElement.href : "";
    results.replaceChildren(...matches.map(entry => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const title = document.createElement("strong");
      const preview = document.createElement("span");
      link.href = entry.href;
      title.textContent = entry.title;
      preview.textContent = excerpt(entry.text, query);
      link.append(title, preview);
      item.append(link);
      return item;
    }));

    const message = query
      ? matches.length
        ? matches.length + (matches.length === 1 ? " result" : " results")
        : "No results. Try a different term."
      : "Browse the documentation.";
    if (loading) status.textContent = message + " Loading more topics…";
    else status.textContent = message;

    if (priorFocus) {
      const replacement = [...results.querySelectorAll("a")].find(link => link.href === priorFocus);
      (replacement || searchBox).focus();
    }
  }

  async function loadOtherPage() {
    if (remoteEntries || loading) return;
    loading = true;
    try {
      const response = await fetch(document.body.dataset.searchPage);
      if (!response.ok) return;
      const other = new DOMParser().parseFromString(await response.text(), "text/html");
      const otherArticle = other.querySelector("main article");
      if (otherArticle) remoteEntries = indexArticle(otherArticle, response.url);
    } catch {
      // Local results remain available when the other page cannot be loaded.
    } finally {
      loading = false;
      if (searchDialog.open) renderResults();
    }
  }

  function openSearch() {
    if (searchDialog.open || imageDialog?.open) return;
    searchBox.value = "";
    searchDialog.showModal();
    searchBox.focus();
    loadOtherPage();
    renderResults();
  }

  searchButton.hidden = false;
  searchButton.addEventListener("click", openSearch);
  searchBox.addEventListener("input", renderResults);
  document.querySelector("[data-close-search]").addEventListener("click", () => searchDialog.close());

  results.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    if (link.getAttribute("href").startsWith("#")) openFaqAnswer(link.hash);
    searchDialog.close();
  });

  searchDialog.addEventListener("keydown", event => {
    const links = [...results.querySelectorAll("a")];
    const index = links.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      searchDialog.close();
    } else if (event.key === "Enter" && event.target === searchBox && links.length) {
      event.preventDefault();
      links[0].click();
    } else if (event.key === "ArrowDown" && (index >= 0 || event.target === searchBox) && links.length) {
      event.preventDefault();
      links[Math.min(index + 1, links.length - 1)].focus();
    } else if (event.key === "ArrowUp" && index >= 0) {
      event.preventDefault();
      (links[index - 1] || searchBox).focus();
    }
  });

  document.addEventListener("keydown", event => {
    const typing = event.target.closest("input, textarea, select, [contenteditable]");
    const slash = event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;
    const command = event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey);
    if (event.defaultPrevented || (!slash && !command) || searchDialog.open || imageDialog?.open) return;
    event.preventDefault();
    openSearch();
  });
}

const captureGallery = manual.querySelector("[data-capture-gallery]");
const captureNotice = manual.querySelector("[data-capture-notice]");
const captureIntro = manual.querySelector("[data-capture-intro]");
const captureSlots = [...manual.querySelectorAll("[data-figures]")];

function syncCaptureGallery() {
  if (!captureGallery) return;
  captureGallery.hidden = !captureGallery.childElementCount;
  captureNotice.hidden = !captureGallery.hidden;
  captureIntro.hidden = captureGallery.hidden;
}

function addCapture(group, capture) {
  const figure = document.createElement("figure");
  const link = document.createElement("a");
  const image = document.createElement("img");
  const caption = document.createElement("figcaption");
  link.href = capture.src;
  image.src = capture.src;
  image.alt = capture.alt;
  image.loading = "lazy";
  if (capture.width && capture.height) {
    image.width = capture.width;
    image.height = capture.height;
  }
  image.addEventListener("error", () => {
    figure.remove();
    if (group === captureGallery) syncCaptureGallery();
  }, { once: true });
  caption.textContent = capture.caption;
  link.append(image);
  figure.append(link, caption);
  group.append(figure);
}

for (const capture of window.manualScreenshots || []) {
  const slot = captureSlots.find(group => group.dataset.figures === capture.section);
  if (!slot) continue;
  addCapture(slot, capture);
  if (captureGallery) addCapture(captureGallery, capture);
}
syncCaptureGallery();

if (imageDialog?.showModal) {
  const imageView = imageDialog.querySelector("img");
  const imageCaption = document.getElementById("figure-description");
  const imageOriginal = imageDialog.querySelector("[data-original-image]");

  manual.addEventListener("click", event => {
    const link = event.target.closest("figure a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    imageView.src = link.href;
    imageView.alt = link.querySelector("img").alt;
    imageOriginal.href = link.href;
    imageCaption.textContent = link.closest("figure").querySelector("figcaption").textContent;
    imageDialog.showModal();
  });

  document.querySelector("[data-close-image]").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("close", () => imageView.removeAttribute("src"));
}

for (const dialog of [searchDialog, imageDialog].filter(Boolean)) {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

const guideLinks = [...document.querySelectorAll(".sidebar nav a, [data-toc] a")];
if (guideLinks.length) {
  const linkedIds = new Set(guideLinks.map(link => link.hash.slice(1)));
  const headings = [...manual.querySelectorAll("h1[id], h2[id]")].filter(heading => linkedIds.has(heading.id));
  const header = document.querySelector(".top");
  let current = "";
  let pending = false;

  function markSection() {
    pending = false;
    const headerBottom = header.getBoundingClientRect().bottom;
    const threshold = headerBottom + 32;
    const reached = headings.filter(heading => heading.getBoundingClientRect().top <= threshold);
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const target = document.getElementById(location.hash.slice(1));
    const linkedHeading = target?.closest("section")?.querySelector("h2");
    const linkedTop = linkedHeading?.getBoundingClientRect().top;
    const visibleLink = linkedTop >= headerBottom && linkedTop < window.innerHeight;
    const heading = atEnd ? (visibleLink ? linkedHeading : headings.at(-1)) : (reached.at(-1) || headings[0]);
    if (!heading || current === heading.id) return;
    current = heading.id;
    for (const link of guideLinks) {
      if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function scheduleSectionCheck() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(markSection);
  }

  markSection();
  window.addEventListener("scroll", scheduleSectionCheck, { passive: true });
  window.addEventListener("resize", scheduleSectionCheck);
  window.addEventListener("hashchange", scheduleSectionCheck);
  window.addEventListener("load", scheduleSectionCheck, { once: true });
}

const copyStatus = document.querySelector(".copy-status");
let hideCopyStatus;
for (const heading of manual.querySelectorAll("h2[id], h3[id]")) {
  const title = heading.textContent;
  const copyButton = document.createElement("button");
  copyButton.className = "copy-link";
  copyButton.type = "button";
  copyButton.textContent = "#";
  copyButton.title = "Copy link to " + title;
  copyButton.setAttribute("aria-label", copyButton.title);

  copyButton.addEventListener("click", async () => {
    const url = new URL(location.href);
    url.search = "";
    url.hash = heading.id;
    try {
      await navigator.clipboard.writeText(url.href);
      copyStatus.textContent = "Section link copied.";
      clearTimeout(hideCopyStatus);
      hideCopyStatus = setTimeout(() => { copyStatus.textContent = ""; }, 2500);
    } catch {
      window.prompt("Copy this section link", url.href);
    }
  });

  const headingRow = document.createElement("div");
  headingRow.className = "section-heading";
  heading.before(headingRow);
  headingRow.append(heading, copyButton);
}

