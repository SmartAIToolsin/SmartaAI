// ==========================
// Favorites
// Hearts update instantly; the list is saved locally and to the account
// ==========================

let favorites = JSON.parse(localStorage.getItem("favorites") || "[]").map(Number);

function isFavorite(id) {
    return favorites.includes(Number(id));
}

function heartButton(id) {
    return `<button class="fav-btn" type="button" onclick="toggleFavorite(${Number(id)})" aria-label="Toggle favorite">${isFavorite(id) ? "❤️" : "🤍"}</button>`;
}

function toggleFavorite(id) {
    id = Number(id);

    if (isFavorite(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    // Update every heart for this tool on the page straight away
    document.querySelectorAll(`.fav-btn[onclick="toggleFavorite(${id})"]`).forEach(btn => {
        btn.textContent = isFavorite(id) ? "❤️" : "🤍";
    });

    // On the Favorites page, remove the card that was un-favorited
    const favPage = document.getElementById("favoritesContainer");
    if (favPage && !isFavorite(id)) {
        document.querySelectorAll(`[data-fav-card="${id}"]`).forEach(card => card.remove());
        if (!favPage.querySelector("[data-fav-card]")) location.reload();
    }

    // Save to the account in the background, if signed in
    if (window.saveFavoritesToCloud) {
        window.saveFavoritesToCloud(favorites).catch(err => console.error("Could not save favorites:", err));
    }
}

// ==========================
// Favorites Page
// ==========================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("favoritesContainer");
    if (!container || typeof tools === "undefined") return;

    const favoriteTools = tools.filter(tool => isFavorite(tool.id));

    if (favoriteTools.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;width:100%;">
                <h2>No Favorite Tools Yet ❤️</h2>
                <p>Add tools from the Home page.</p>
            </div>`;
        return;
    }

    container.innerHTML = favoriteTools.map(tool => `
        <div class="tool-card" data-fav-card="${Number(tool.id)}">
            <img src="${tool.image}" alt="${tool.name}" onerror="this.onerror=null;this.src='images/logo.png'">
            <div class="badge">${tool.category}</div>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <div class="rating">${Number(tool.rating) > 0 ? "⭐ " + Number(tool.rating).toFixed(1) : "New"}</div>
            <div class="badge">${tool.pricing}</div>
            <div class="card-buttons">
                <a href="tool.html?id=${tool.id}" class="btn">View Details</a>
                ${heartButton(tool.id)}
            </div>
        </div>`).join("");
});
