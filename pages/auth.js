var API = 'https://api.freeapi.app/api/v1/users';
var token = localStorage.getItem('token');

export function renderAuth() {
  return `
    <div class="auth-page">
      <div class="auth-card">
        <div id="loader-overlay" class="loader-overlay" hidden><div class="spinner"></div></div>

        <!-- login form -->
        <div id="auth-login">
          <h2>Welcome Back</h2>
          <p class="subtitle">Enter your details to sign in</p>
          <form id="login-form">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit" class="btn-primary">Sign In</button>
          </form>
          <p class="toggle-text">Don't have an account? <span id="show-register" class="link">Sign Up</span></p>
        </div>

        <!-- register form -->
        <div id="auth-register" hidden>
          <h2>Create Account</h2>
          <p class="subtitle">Sign up to get started</p>
          <form id="register-form">
            <input type="email" name="email" placeholder="Email" required>
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit" class="btn-primary">Sign Up</button>
          </form>
          <p class="toggle-text">Already have an account? <span id="show-login" class="link">Sign In</span></p>
        </div>

        <!-- profile section -->
        <div id="auth-profile" hidden>
          <h2>Your Profile</h2>
          <div class="profile-box">
            <div class="avatar" id="profile-avatar">U</div>
            <div class="profile-row"><span>Username</span><span id="p-username">-</span></div>
            <div class="profile-row"><span>Email</span><span id="p-email">-</span></div>
            <div class="profile-row"><span>Role</span><span id="p-role">-</span></div>
          </div>
          <button id="logout-btn" class="btn-secondary">Sign Out</button>
        </div>
      </div>
    </div>
  `;
}

function showToast(msg, isError) {
  var div = document.createElement('div');
  div.className = 'toast ' + (isError ? 'error' : 'success');
  div.textContent = msg;
  document.getElementById('toast-container').appendChild(div);
  setTimeout(function() { div.remove(); }, 3000);
}

export function initAuth() {
  var loginDiv = document.getElementById('auth-login');
  var registerDiv = document.getElementById('auth-register');
  var profileDiv = document.getElementById('auth-profile');
  var loader = document.getElementById('loader-overlay');

  // toggle between forms
  document.getElementById('show-register').onclick = function() {
    loginDiv.hidden = true;
    registerDiv.hidden = false;
  };
  document.getElementById('show-login').onclick = function() {
    registerDiv.hidden = true;
    loginDiv.hidden = false;
  };

  // login
  document.getElementById('login-form').onsubmit = async function(e) {
    e.preventDefault();
    loader.hidden = false;
    var fd = new FormData(e.target);
    try {
      var res = await fetch(API + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: fd.get('username'), password: fd.get('password') })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.message);
      token = data.data.accessToken;
      localStorage.setItem('token', token);
      showToast('Logged in!');
      showProfile(data.data.user);
    } catch (err) { showToast(err.message, true); }
    loader.hidden = true;
  };

  // register
  document.getElementById('register-form').onsubmit = async function(e) {
    e.preventDefault();
    loader.hidden = false;
    var fd = new FormData(e.target);
    try {
      var res = await fetch(API + '/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fd.get('email'), username: fd.get('username'), password: fd.get('password'), role: 'ADMIN' })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showToast('Registered! Please login.');
      registerDiv.hidden = true;
      loginDiv.hidden = false;
    } catch (err) { showToast(err.message, true); }
    loader.hidden = true;
  };

  // logout
  document.getElementById('logout-btn').onclick = async function() {
    try {
      await fetch(API + '/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + token } });
    } catch(e) {}
    token = null;
    localStorage.removeItem('token');
    profileDiv.hidden = true;
    loginDiv.hidden = false;
    showToast('Logged out!');
  };

  function showProfile(user) {
    document.getElementById('p-username').textContent = user.username;
    document.getElementById('p-email').textContent = user.email;
    document.getElementById('p-role').textContent = user.role;
    document.getElementById('profile-avatar').textContent = user.username[0].toUpperCase();
    loginDiv.hidden = true;
    registerDiv.hidden = true;
    profileDiv.hidden = false;
  }

  // check if already logged in
  if (token) {
    loader.hidden = false;
    fetch(API + '/current-user', { headers: { Authorization: 'Bearer ' + token } })
      .then(function(r) {
        if (!r.ok) throw new Error('expired');
        return r.json();
      })
      .then(function(data) {
        showProfile(data.data);
        loader.hidden = true;
      })
      .catch(function() {
        token = null;
        localStorage.removeItem('token');
        loader.hidden = true;
      });
  }
}
