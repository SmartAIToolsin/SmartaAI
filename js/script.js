document.addEventListener("DOMContentLoaded", () => {
    // SmartAITools: search, filters, sorting, cards and page enhancements.
    const allTools = (typeof tools !== "undefined" && Array.isArray(tools)) ? tools : [];
    const themeBtn = document.getElementById("themeBtn");

    if (themeBtn) {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
            themeBtn.textContent = "☀️";
        }
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const dark = document.body.classList.contains("dark-mode");
            localStorage.setItem("theme", dark ? "dark" : "light");
            themeBtn.textContent = dark ? "☀️" : "🌙";
        });
    }

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const categoryFilter = document.getElementById("categoryFilter");
    const pricingFilter = document.getElementById("pricingFilter");
    const sortFilter = document.getElementById("sortFilter");
    const toolContainer = document.getElementById("toolContainer");

    // Build category choices from the actual data so new categories are not missed.
    if (categoryFilter) {
        const selectedCategory = categoryFilter.value || "All";
        const categories = [...new Set(allTools.map(t => t.category).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b));
        categoryFilter.innerHTML = '<option value="All">All Categories</option>' +
            categories.map(category =>
                `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`
            ).join("");
        categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "All";
    }

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[char]));
    }

    function normalizePricing(value) {
        return String(value || "").toLowerCase().replace(/\s+/g, "").replace(/&/g, "+");
    }

    function createToolCardMarkup(tool) {
        const favoriteButton = typeof window.isFavorite === "function"
            ? `<button class="fav-btn" type="button" onclick="toggleFavorite(${Number(tool.id)})" aria-label="Toggle ${escapeHtml(tool.name)} favorite">${window.isFavorite(tool.id) ? "❤️" : "🤍"}</button>`
            : "";
        return `
        <article class="tool-card">
            <div class="tool-header">
                <img src="${escapeHtml(tool.image)}" alt="${escapeHtml(tool.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/logo.png'">
                <div class="tool-title">
                    <h3>${escapeHtml(tool.name)}</h3>
                    <div class="tool-category">${escapeHtml(tool.category)}</div>
                </div>
            </div>
            <div class="tool-body"><p>${escapeHtml(tool.description)}</p></div>
            <div class="tool-footer">
                <div class="rating">${Number(escapeHtml(tool.rating)) > 0 ? "⭐ " + Number(tool.rating).toFixed(1) : "New"}</div>
                <div class="card-buttons">
                    <a href="tool.html?id=${encodeURIComponent(tool.id)}" class="btn">Details</a>
                    ${favoriteButton}
                    <a href="${escapeHtml(tool.website)}" target="_blank" rel="noopener noreferrer" class="visit-btn">Visit Website</a>
                </div>
            </div>
        </article>`;
    }

    if (toolContainer) {
        function renderTools() {
            const keyword = (searchInput?.value || "").trim().toLowerCase();
            const category = categoryFilter?.value || "All";
            const pricing = pricingFilter?.value || "All";
            const sort = sortFilter?.value || "default";

            let filtered = allTools.filter(tool => {
                const searchable = [tool.name, tool.category, tool.description]
                    .join(" ").toLowerCase();
                const matchesSearch = !keyword || searchable.includes(keyword);
                const matchesCategory = category === "All" || tool.category === category;
                const matchesPricing = pricing === "All" ||
                    normalizePricing(tool.pricing) === normalizePricing(pricing);
                return matchesSearch && matchesCategory && matchesPricing;
            });

            if (sort === "rating") filtered.sort((a, b) => Number(b.rating) - Number(a.rating));
            if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

            if (typeof getPaginatedTools === "function") {
                const totalPages = Math.max(1, Math.ceil(filtered.length / (window.TOOLS_PER_PAGE || 12)));
                if (typeof currentPage !== "undefined" && currentPage > totalPages) currentPage = 1;
            }
            const pageTools = typeof getPaginatedTools === "function"
                ? getPaginatedTools(filtered) : filtered;

            toolContainer.innerHTML = pageTools.length
                ? pageTools.map(createToolCardMarkup).join("")
                : '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;"><h3>No tools found</h3><p>Try another search or reset your filters.</p></div>';

            const hasActiveFilters = keyword || category !== "All" || pricing !== "All" || sort !== "default";
            let resetButton = document.getElementById("clearAllFiltersBtn");
            if (hasActiveFilters) {
                if (!resetButton) {
                    resetButton = document.createElement("button");
                    resetButton.id = "clearAllFiltersBtn";
                    resetButton.className = "btn";
                    resetButton.type = "button";
                    resetButton.textContent = "Reset Filters 🔄";
                    resetButton.style.margin = "0 0 20px";
                    toolContainer.parentNode.insertBefore(resetButton, toolContainer);
                    resetButton.addEventListener("click", () => {
                        if (searchInput) searchInput.value = "";
                        if (categoryFilter) categoryFilter.value = "All";
                        if (pricingFilter) pricingFilter.value = "All";
                        if (sortFilter) sortFilter.value = "default";
                        if (typeof currentPage !== "undefined") currentPage = 1;
                        renderTools();
                    });
                }
            } else if (resetButton) {
                resetButton.remove();
            }

            if (typeof renderPagination === "function") renderPagination(filtered, renderTools);
        }

        // Open from the Categories page: tools.html?category=Chat%20AI
        const urlCategory = new URLSearchParams(window.location.search).get("category");
        if (categoryFilter && urlCategory && [...categoryFilter.options].some(o => o.value === urlCategory)) {
            categoryFilter.value = urlCategory;
        }
        renderTools();
        searchInput?.addEventListener("input", () => {
            if (typeof currentPage !== "undefined") currentPage = 1;
            renderTools();
        });
        searchBtn?.addEventListener("click", () => {
            if (typeof currentPage !== "undefined") currentPage = 1;
            renderTools();
        });
        categoryFilter?.addEventListener("change", () => {
            if (typeof currentPage !== "undefined") currentPage = 1;
            renderTools();
        });
        pricingFilter?.addEventListener("change", () => {
            if (typeof currentPage !== "undefined") currentPage = 1;
            renderTools();
        });
        sortFilter?.addEventListener("change", () => {
            if (typeof currentPage !== "undefined") currentPage = 1;
            renderTools();
        });
    }

    // Search suggestions, if the page contains the suggestion panel.
    const suggestionBox = document.getElementById("searchSuggestions");
    if (searchInput && suggestionBox) {
        searchInput.addEventListener("input", () => {
            const keyword = searchInput.value.trim().toLowerCase();
            suggestionBox.innerHTML = "";
            if (!keyword) { suggestionBox.style.display = "none"; return; }
            const matches = allTools.filter(t => t.name.toLowerCase().includes(keyword)).slice(0, 6);
            if (!matches.length) { suggestionBox.style.display = "none"; return; }
            matches.forEach(tool => {
                const item = document.createElement("button");
                item.type = "button";
                item.className = "search-item";
                item.innerHTML = `<strong>${escapeHtml(tool.name)}</strong><small>${escapeHtml(tool.category)}</small>`;
                item.addEventListener("click", () => {
                    window.location.href = `tool.html?id=${encodeURIComponent(tool.id)}`;
                });
                suggestionBox.appendChild(item);
            });
            suggestionBox.style.display = "block";
        });
        document.addEventListener("click", event => {
            if (!suggestionBox.contains(event.target) && event.target !== searchInput) {
                suggestionBox.style.display = "none";
            }
        });
    }

    // Tool details are handled by tool.js when that script is included.
    // Featured tools section.
    const featuredContainer = document.getElementById("featuredTools");
    if (featuredContainer) {
        featuredContainer.innerHTML = allTools.slice(0, 6).map(tool => `
            <article class="tool-card">
                <img src="${escapeHtml(tool.image)}" alt="${escapeHtml(tool.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/logo.png'">
                <h3>${escapeHtml(tool.name)}</h3>
                <p>${escapeHtml(tool.description)}</p>
                <div class="rating">${Number(escapeHtml(tool.rating)) > 0 ? "⭐ " + Number(tool.rating).toFixed(1) : "New"}</div>
                <a class="visit-btn" href="${escapeHtml(tool.website)}" target="_blank" rel="noopener noreferrer">Visit Website</a>
            </article>
        `).join("");
    }
});
