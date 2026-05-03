export function renderHome() {
  return `
    <div class="home-page">
      <h1>FreeAPI Projects</h1>
      <p>All 8 projects built using the FreeAPI. Click any project from the sidebar to view it.</p>

      <div class="project-grid">
        <a href="#auth" class="project-card">
          <span class="project-icon">🔐</span>
          <h3>Authentication</h3>
          <p>Login, Register, Logout & Profile</p>
        </a>
        <a href="#youtube" class="project-card">
          <span class="project-icon">▶️</span>
          <h3>YouTube Videos</h3>
          <p>Video listing interface</p>
        </a>
        <a href="#products" class="project-card">
          <span class="project-icon">🛒</span>
          <h3>Products</h3>
          <p>E-commerce product cards</p>
        </a>
        <a href="#quotes" class="project-card">
          <span class="project-icon">💬</span>
          <h3>Quotes</h3>
          <p>Inspirational quotes gallery</p>
        </a>
        <a href="#jokes" class="project-card">
          <span class="project-icon">😂</span>
          <h3>Random Jokes</h3>
          <p>Joke generator</p>
        </a>
        <a href="#cats" class="project-card">
          <span class="project-icon">🐱</span>
          <h3>Random Cats</h3>
          <p>Cat image viewer</p>
        </a>
        <a href="#meals" class="project-card">
          <span class="project-icon">🍽️</span>
          <h3>Meals</h3>
          <p>Recipe listing</p>
        </a>
        <a href="#users" class="project-card">
          <span class="project-icon">👥</span>
          <h3>Random Users</h3>
          <p>User profile cards</p>
        </a>
      </div>
    </div>
  `;
}
