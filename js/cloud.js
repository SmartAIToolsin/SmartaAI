// ==========================================================
// SmartAITools - Favorites saved to the user's account (Supabase)
// ==========================================================
import { supabase } from "./auth.js";

async function pushFavorites(userId, list) {
    const { error } = await supabase
        .from("favorites")
        .upsert({ user_id: userId, tool_ids: list, updated_at: new Date().toISOString() });
    if (error) throw error;
}

// Called by favorites.js whenever the list changes
window.saveFavoritesToCloud = async (list) => {
    const { data } = await supabase.auth.getUser();
    if (!data?.user) return;
    await pushFavorites(data.user.id, list);
};

// On login: merge cloud and local favorites, then refresh once if anything changed
supabase.auth.onAuthStateChange(async (event, session) => {
    if (!session?.user) return;
    if (event !== "INITIAL_SESSION" && event !== "SIGNED_IN") return;

    try {
        const userId = session.user.id;
        const { data, error } = await supabase
            .from("favorites")
            .select("tool_ids")
            .eq("user_id", userId)
            .maybeSingle();
        if (error) throw error;

        const cloud = Array.isArray(data?.tool_ids) ? data.tool_ids : [];
        const local = JSON.parse(localStorage.getItem("favorites") || "[]");
        const merged = [...new Set([...cloud, ...local])];

        await pushFavorites(userId, merged);

        const changed = merged.length !== local.length || merged.some(id => !local.includes(id));
        localStorage.setItem("favorites", JSON.stringify(merged));
        if (changed) location.reload();
    } catch (err) {
        console.error("Favorites sync failed:", err);
    }
});
