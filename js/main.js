// main.js - global helpers and navbar interactions
const STORAGE_KEY = 'lp_state_v1';
const DARK_KEY = 'lp_dark';

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hamburger menu toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu on link click (mobile UX)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }

  // Logout buttons
  document.querySelectorAll('#logoutBtn, #logout2').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Logout? This will clear your progress (demo).')) {
        localStorage.removeItem(STORAGE_KEY);
        location.href = 'index.html';
      }
    });
  });

  // Profile icon click
  document.querySelectorAll('.profile-icon').forEach(icon => {
    icon.addEventListener('click', () => location.href = 'profile.html');
  });

  // Dark mode toggle
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) {
    // Apply saved dark mode preference
    if (localStorage.getItem(DARK_KEY) === '1') {
      document.body.classList.add('dark');
    }

    darkToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem(DARK_KEY, isDark ? '1' : '0');
    });
  }
});

// Utility: Load JSON file
async function loadCoursesJSON() {
  try {
    const resp = await fetch('data/courses.json', { cache: 'no-store' });
    if (!resp.ok) throw new Error('Failed to load courses.json');
    return await resp.json();
  } catch (err) {
    console.error('loadCoursesJSON', err);
    return [];
  }
}

// Read/write app state
function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}
function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
