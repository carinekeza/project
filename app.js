/* ============================================================
   KEZA CONNECT – app.js
   ============================================================ */

// ---- Navbar scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const bars = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars[0].style.transform = '';
    bars[1].style.opacity = '';
    bars[2].style.transform = '';
  }
});

// Close menu on nav-link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  });
});

// ---- Tab switching ----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
  });
});

// ---- Toggle password visibility ----
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.textContent = input.type === 'password' ? '👁' : '🙈';
  });
});

// ---- Password strength meter ----
const suPw = document.getElementById('suPw');
const pwStrength = document.getElementById('pwStrength');
if (suPw && pwStrength) {
  suPw.addEventListener('input', () => {
    const val = suPw.value;
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    const widths = ['0%', '25%', '50%', '75%', '100%'];
    const colors = ['transparent', '#e53e3e', '#f6ad55', '#4299e1', '#27a85f'];
    pwStrength.style.setProperty('--pw-w', widths[score]);
    pwStrength.style.setProperty('--pw-color', colors[score]);
  });
}

// ---- Validation helpers ----
function showError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (err) err.textContent = msg;
}
function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) input.classList.remove('error');
  if (err) err.textContent = '';
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Login Form ----
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    clearError('loginEmail', 'loginEmailErr');
    clearError('loginPw', 'loginPwErr');

    const email = document.getElementById('loginEmail').value.trim();
    const pw = document.getElementById('loginPw').value;

    if (!email) {
      showError('loginEmail', 'loginEmailErr', 'Email is required.'); valid = false;
    } else if (!isValidEmail(email)) {
      showError('loginEmail', 'loginEmailErr', 'Enter a valid email address.'); valid = false;
    }

    if (!pw) {
      showError('loginPw', 'loginPwErr', 'Password is required.'); valid = false;
    } else if (pw.length < 6) {
      showError('loginPw', 'loginPwErr', 'Password must be at least 6 characters.'); valid = false;
    }

    if (!valid) return;

    // Simulate login
    showToast('Signing in… Welcome back! 👋');
    setTimeout(() => {
      showSuccess();
      updateNavbarForLogin(true);
    }, 1200);
  });
}

// ---- Sign Up Form ----
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    clearError('suFirst', 'suFirstErr');
    clearError('suEmail', 'suEmailErr');
    clearError('suRole', 'suRoleErr');

    const first = document.getElementById('suFirst').value.trim();
    const email = document.getElementById('suEmail').value.trim();
    const role  = document.getElementById('suRole').value;
    const pw    = document.getElementById('suPw').value;

    if (!first) {
      showError('suFirst', 'suFirstErr', 'First name is required.'); valid = false;
    }
    if (!email) {
      showError('suEmail', 'suEmailErr', 'Email is required.'); valid = false;
    } else if (!isValidEmail(email)) {
      showError('suEmail', 'suEmailErr', 'Enter a valid email address.'); valid = false;
    }
    if (!role) {
      showError('suRole', 'suRoleErr', 'Please select your role.'); valid = false;
    }
    if (!pw || pw.length < 8) {
      showToast('Password must be at least 8 characters.', true); valid = false;
    }

    if (!valid) return;

    showToast('Creating your account… 🚀');
    setTimeout(() => handleSignupSuccess(email), 1200);
  });
}

function activateTab(tabName) {
  tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  tabContents.forEach(c => c.classList.toggle('active', c.id === 'tab-' + tabName));
}

function showSuccess() {
  const tabs = document.querySelector('.login-tabs');
  const allTabs = document.querySelectorAll('.tab-content');
  const success = document.getElementById('formSuccess');
  if (tabs) tabs.style.display = 'none';
  allTabs.forEach(t => t.classList.add('hidden'));
  if (success) {
    success.classList.remove('hidden');
    success.style.display = 'block';
  }
}

function handleSignupSuccess(email) {
  showToast('Account created. Please sign in now.');
  activateTab('login');
  const loginEmail = document.getElementById('loginEmail');
  const loginPw = document.getElementById('loginPw');
  if (loginEmail && email) {
    loginEmail.value = email;
  }
  if (loginPw) {
    loginPw.focus();
  }
}

function updateNavbarForLogin(isLoggedIn) {
  const loginBtn = document.querySelector('.nav-actions .btn-outline[href="#login"]');
  const signupBtn = document.querySelector('.nav-actions .btn-primary[href="#signup"]');
  const logoutBtn = document.getElementById('logoutBtn');
  if (isLoggedIn) {
    if (loginBtn) loginBtn.classList.add('hidden');
    if (signupBtn) signupBtn.classList.add('hidden');
    if (logoutBtn) logoutBtn.classList.remove('hidden');
  } else {
    if (loginBtn) loginBtn.classList.remove('hidden');
    if (signupBtn) signupBtn.classList.remove('hidden');
    if (logoutBtn) logoutBtn.classList.add('hidden');
  }
}

function logout() {
  // Reset form to login state
  const tabs = document.querySelector('.login-tabs');
  const success = document.getElementById('formSuccess');
  if (tabs) tabs.style.display = 'flex';
  if (success) {
    success.classList.add('hidden');
    success.style.display = 'none';
  }
  // Clear form fields
  document.getElementById('loginForm').reset();
  document.getElementById('signupForm').reset();
  // Activate login tab
  activateTab('login');
  // Update navbar
  updateNavbarForLogin(false);
  showToast('Logged out successfully.');
}

// ---- Toast ----
function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.style.borderLeftColor = isError ? '#e53e3e' : 'var(--green)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ---- Scroll-reveal (Intersection Observer) ----
const revealEls = document.querySelectorAll(
  '.service-card, .step, .testimonial-card, .about-grid > *, .stat'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
  observer.observe(el);
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--green)' : '';
  });
});

// ---- Hash-based tab activation ----
function handleHashChange() {
  if (window.location.hash === '#signup') {
    activateTab('signup');
  } else if (window.location.hash === '#login') {
    activateTab('login');
  }
}
window.addEventListener('hashchange', handleHashChange);
handleHashChange();

// ---- Initialize ----
updateNavbarForLogin(false);
const logoutBtn = document.getElementById('logoutBtn');
const logoutFromSuccess = document.getElementById('logoutFromSuccess');
if (logoutBtn) logoutBtn.addEventListener('click', logout);
if (logoutFromSuccess) logoutFromSuccess.addEventListener('click', logout);
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    showToast('Social login coming soon! 🔜');
  });
});
