const addressBar = document.getElementById("addressBar");

/* This is the REAL address of the current page */
let currentAddress = "https://www.yourtrustedbrowser.com";

/* --- Helpers --- */

function isUrl(input) {
  // Simple check: has a dot and no spaces, or starts with http(s)://
  return /^https?:\/\//i.test(input) || (/\S+\.\S+/.test(input) && !input.includes(" "));
}

function performSearch(query) {
  const searchPage = document.querySelector(".search-page");
  const resultsPage = document.getElementById("results-page-1");
  const resultsList = document.getElementById("resultsList-1");

  // Generate some fake results
  const fakeResults = [
    {
      title: `${query} - Wikipedia`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`,
      snippet: `Learn everything about ${query} on Wikipedia, the free encyclopedia.`,
    },
    {
      title: `${query} - Latest News`,
      url: `https://news.example.com/search?q=${encodeURIComponent(query)}`,
      snippet: `Read the latest news and updates about ${query} from trusted sources.`,
    },
    {
      title: `What is ${query}? - Explained`,
      url: `https://www.explainit.com/${encodeURIComponent(query)}`,
      snippet: `A comprehensive guide explaining ${query} in simple terms for everyone.`,
    },
    {
      title: `${query} - Official Site`,
      url: `https://www.${query.toLowerCase().replace(/\s+/g, "")}.com`,
      snippet: `The official homepage for ${query}. Find information, resources, and more.`,
    },
    {
      title: `Reddit: Best discussions about ${query}`,
      url: `https://www.reddit.com/search/?q=${encodeURIComponent(query)}`,
      snippet: `Join the conversation. Thousands of Reddit threads discussing ${query}.`,
    },
  ];

  // Render results
  resultsList.innerHTML = fakeResults
    .map(
      (r) => `
      <div class="result-item">
        <div class="result-url" style="font-size:13px; color:#006621; margin-bottom:2px;">${r.url}</div>
        <a class="result-title" href="#" onclick="return false;">${r.title}</a>
        <div class="result-snippet" style="font-size:14px; color:#444; margin-top:4px;">${r.snippet}</div>
      </div>
    `
    )
    .join("");

  // Show results, hide search page
  searchPage.style.display = "none";
  resultsPage.style.display = "block";

  // Update address bar to reflect search
  const searchUrl = `https://www.yourtrustedbrowser.com/search?q=${encodeURIComponent(query)}`;
  currentAddress = searchUrl;
  addressBar.value = searchUrl;
}

/* --- Search input on the main page --- */

const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) performSearch(query);
  }
});

/* --- Address bar --- */

addressBar.addEventListener("focus", () => {
  addressBar.select();
});

addressBar.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();

    const input = addressBar.value.trim();
    if (!input) return;

    if (isUrl(input)) {
      // Treat as navigation
      currentAddress = input.startsWith("http") ? input : "https://" + input;
      addressBar.value = currentAddress;
      addressBar.blur();
    } else {
      // Treat as a search query
      addressBar.blur();
      performSearch(input);
    }
  }
});

addressBar.addEventListener("blur", () => {
  // Snap back to the real address
  addressBar.value = currentAddress;
});