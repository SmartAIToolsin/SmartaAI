// ==========================
// Pagination
// Previous / Next buttons with a short page list
// ==========================

const TOOLS_PER_PAGE = 12;
let currentPage = 1;

function getPaginatedTools(toolList) {
    const start = (currentPage - 1) * TOOLS_PER_PAGE;
    return toolList.slice(start, start + TOOLS_PER_PAGE);
}

// Returns the page numbers to show, e.g. [1, "…", 4, 5, 6, "…", 18]
function pageWindow(total, current) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = new Set([1, total, current - 1, current, current + 1]);
    const sorted = [...pages].filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
    const out = [];
    sorted.forEach((p, i) => {
        if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
        out.push(p);
    });
    return out;
}

function renderPagination(toolList, renderCallback) {
    const pagination = document.getElementById("pagination");
    if (!pagination) return;

    pagination.innerHTML = "";
    const totalPages = Math.ceil(toolList.length / TOOLS_PER_PAGE);
    if (totalPages <= 1) return;

    const go = page => {
        currentPage = page;
        renderCallback();
        window.scrollTo({ top: document.getElementById("toolContainer")?.offsetTop - 120 || 0, behavior: "smooth" });
    };

    const makeButton = (label, page, opts = {}) => {
        const btn = document.createElement("button");
        btn.textContent = label;
        if (opts.active) btn.classList.add("active");
        if (opts.disabled) btn.disabled = true;
        if (opts.ellipsis) {
            btn.disabled = true;
            btn.classList.add("ellipsis");
        }
        if (!opts.disabled && !opts.ellipsis) btn.onclick = () => go(page);
        return btn;
    };

    pagination.appendChild(makeButton("‹ Previous", currentPage - 1, { disabled: currentPage === 1 }));

    pageWindow(totalPages, currentPage).forEach(item => {
        if (item === "…") {
            pagination.appendChild(makeButton("…", null, { ellipsis: true }));
        } else {
            pagination.appendChild(makeButton(item, item, { active: item === currentPage }));
        }
    });

    pagination.appendChild(makeButton("Next ›", currentPage + 1, { disabled: currentPage === totalPages }));
}
