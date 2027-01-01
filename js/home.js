// ==========================================================
// SmartAITools - Home page content, built from the tool list
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
    if (typeof tools === "undefined" || !Array.isArray(tools)) return;

    const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const card = t => `
        <article class="tool-card">
            <div class="tool-header">
                <img src="${esc(t.image)}" alt="${esc(t.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/logo.png'">
                <div class="tool-title">
                    <h3>${esc(t.name)}</h3>
                    <div class="tool-category">${esc(t.category)}</div>
                </div>
            </div>
            <div class="tool-body"><p>${esc(t.description)}</p></div>
            <div class="tool-footer">
                <div class="rating">${Number(esc(t.rating)) > 0 ? "⭐ " + Number(t.rating).toFixed(1) : "New"}</div>
                ${typeof heartButton === "function" ? heartButton(t.id) : ""}
                    <div class="card-buttons">
                    <a href="tool.html?id=${encodeURIComponent(t.id)}" class="btn">Details</a>
                    <a href="${esc(t.website)}" target="_blank" rel="noopener noreferrer" class="visit-btn">Visit Website</a>
                </div>
            </div>
        </article>`;

    const fill = (id, list) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = list.map(card).join("");
    };

    // Trending = highest rated; Latest = most recently added (end of the list)
    fill("trendingContainer", [...tools].sort((a, b) => Number(b.rating) - Number(a.rating)).slice(0, 6));
    fill("latestContainer", tools.slice(-6).reverse());


    // Editor's picks: fixed list of well-known tools, shown when they exist in the data
    const picks = ["ChatGPT", "Claude", "Gemini", "Midjourney", "Cursor", "Perplexity AI"];
    fill("featuredTools", picks
        .map(name => tools.find(t => t.name.toLowerCase() === name.toLowerCase()))
        .filter(Boolean));

    // Real numbers from the tool list
    const categories = [...new Set(tools.map(t => t.category))];
    const counts = {};
    tools.forEach(t => counts[t.category] = (counts[t.category] || 0) + 1);

    document.querySelectorAll("[data-stat]").forEach(el => {
        const key = el.dataset.stat;
        if (key === "tools") el.textContent = tools.length;
        if (key === "categories") el.textContent = categories.length;
    });

    // Category cards: real counts, and link to the filtered tools page
    // Cards that group several categories
    const GROUPS = {
        "Business AI": ["Sales AI", "Finance AI", "HR AI", "Customer Support AI", "Analytics AI", "Enterprise AI", "Legal AI"]
    };

    document.querySelectorAll(".categories-grid .category-card").forEach(a => {
        const name = a.querySelector("h3")?.textContent.trim();
        const span = a.querySelector("span");

        if (GROUPS[name]) {
            const total = GROUPS[name].reduce((sum, c) => sum + (counts[c] || 0), 0);
            if (span) span.textContent = `${total} Tools`;
            a.setAttribute("href", "usecases.html");
            return;
        }

        if (counts[name]) {
            if (span) span.textContent = `${counts[name]} Tools`;
            a.setAttribute("href", `tools.html?category=${encodeURIComponent(name)}`);
        } else if (span) {
            span.textContent = "Browse tools";
        }
    });
});
