// ==========================================================
// SmartAITools - Accounts (Supabase Auth)
// Must be loaded as <script type="module">
// ==========================================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Turn Supabase error messages into messages people can understand
export function friendlyError(err) {
    const raw = String(err?.message || "");
    const msg = raw.toLowerCase();
    if (msg.includes("invalid login credentials")) return "Wrong email or password.";
    if (msg.includes("already registered") || msg.includes("already been registered"))
        return "This email already has an account. Please log in.";
    if (msg.includes("password should be at least")) return "Password must be at least 6 characters.";
    if (msg.includes("pwned") || msg.includes("breach") || msg.includes("weak") || msg.includes("common"))
        return "This password is too common or weak. Please choose a stronger one, for example with letters, numbers and a symbol.";
    if (msg.includes("invalid email") || msg.includes("email address") && msg.includes("invalid"))
        return "Supabase did not accept this email address. Try a different email, such as a Gmail address.";
    if (msg.includes("email not confirmed")) return "Please confirm your email first. Check your inbox.";
    if (msg.includes("rate limit") || msg.includes("too many")) return "Too many attempts. Please wait a few minutes and try again.";
    if (msg.includes("signups not allowed") || msg.includes("signup is disabled"))
        return "New sign-ups are turned off. Turn on Email sign-ups in Supabase → Authentication → Providers.";
    if (msg.includes("failed to fetch") || msg.includes("network")) return "Network error. Check your connection.";
    // Show the real message so it can be fixed, rather than a vague error
    return raw ? "Sign-up failed: " + raw : "Something went wrong. Please try again.";
}

// Returns { session } - session is null when the user must confirm their email first
export async function registerUser(name, email, password) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } }
    });
    if (error) throw error;
    return data;
}

export async function loginUser(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.user;
}

export async function logoutUser() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
}

export async function resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: new URL("login.html", location.href).href
    });
    if (error) throw error;
}

// ----------------------------------------------------------
// Header: show name + Logout when signed in, Login/Register when not
// ----------------------------------------------------------
function renderHeader(user) {
    const userArea = document.getElementById("userArea");
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    if (loginBtn) loginBtn.style.display = user ? "none" : "";
    if (registerBtn) registerBtn.style.display = user ? "none" : "";
    if (!userArea) return;

    userArea.innerHTML = "";
    if (!user) return;

    const name = document.createElement("span");
    name.className = "user-name";
    name.textContent = "👋 " + (user.user_metadata?.full_name || user.email);

    const btn = document.createElement("button");
    btn.className = "btn logout-btn";
    btn.textContent = "Logout";
    btn.addEventListener("click", async () => {
        btn.disabled = true;
        btn.textContent = "Logging out...";
        try {
            await supabase.auth.signOut();
        } catch (err) {
            console.error("Logout error:", err);
        }
        // Remove the saved login in this browser, even if the server call failed
        Object.keys(localStorage)
            .filter(key => key.startsWith("sb-"))
            .forEach(key => localStorage.removeItem(key));
        location.href = "index.html";
    });

    userArea.append(name, btn);
}

supabase.auth.onAuthStateChange((_event, session) => renderHeader(session?.user ?? null));
