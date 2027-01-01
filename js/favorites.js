<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My Favorites | SmartAITools</title>
<link rel="icon" href="images/favicon.png">
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<header class="header">
    <div class="container header-container">
        <a href="index.html" class="logo">
            <img src="images/logo.png" class="logo-img" alt="SmartAITools">
            <span>SmartAITools</span>
        </a>
        <nav class="navbar">
            <a href="index.html">Home</a>
            <a href="tools.html">AI Tools</a>
            <a href="find-tool.html">Find a Tool</a>
            <a href="usecases.html">Use Cases</a>
            <a href="categories.html">Categories</a>
            <a href="blog.html">Blog</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
        </nav>
        <div class="header-actions">
            <button id="themeBtn" class="icon-btn">🌙</button>
            <a href="favorites.html" class="btn">❤️ Favorites</a>
            <a href="login.html" class="btn" id="loginBtn">Login</a>
            <a href="register.html" class="btn" id="registerBtn">Register</a>
            <div id="userArea"></div>
        </div>
    </div>
</header>

<main class="container" style="padding:40px 20px;">
    <h1>My Favorite AI Tools</h1>
    <p>Tools you saved with the heart button.</p>
    <div id="favoritesContainer" class="tools-grid" style="margin-top:24px;"></div>
</main>

<footer class="footer">
    <div class="container">
        <p>© 2027 SmartAITools. All rights reserved.</p>
        <p>
            <a href="about.html">About</a> ·
            <a href="editorial.html">Editorial Policy</a> ·
            <a href="privacy.html">Privacy</a> ·
            <a href="terms.html">Terms</a> ·
            <a href="contact.html">Contact</a>
        </p>
    </div>
</footer>

<script src="js/data.js"></script>
<script src="js/favorites.js"></script>
<script src="js/script.js"></script>
<script src="js/i18n.js"></script>
<script type="module" src="js/auth.js"></script>
<script type="module" src="js/cloud.js"></script>
</body>
</html>
