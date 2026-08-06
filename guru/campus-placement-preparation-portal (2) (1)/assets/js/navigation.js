/**
 * navigation.js - Navigation Header & Sidebar Component Renderer
 * Dynamically mounts top header, sidebar, active page highlighting, user badge, and mobile drawer
 */

import { store } from './store.js';
import { auth } from './auth.js';
import { toggleTheme } from './app.js';

export function renderNavigation() {
  const user = store.getUserSession();
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Render Top Header
  const headerContainer = document.getElementById('header-mount');
  if (headerContainer) {
    const pageTitles = {
      'dashboard.html': 'Student Dashboard',
      'aptitude.html': 'Aptitude Practice Suite',
      'coding.html': 'Interactive Coding Workspace',
      'interview.html': 'AI Mock Interview Simulator',
      'analytics.html': 'Analytics & Submission Logs',
      'index.html': 'Placement Portal',
      'login.html': 'Account Access'
    };
    const currentTitle = pageTitles[currentPage] || 'Campus Placement Portal';

    headerContainer.innerHTML = `
      <header class="app-header">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <button id="mobile-menu-toggle" class="btn-icon" style="display: none;" aria-label="Toggle Navigation">
            <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          <h1 class="header-page-title">${currentTitle}</h1>
        </div>

        <div class="header-actions">
          <button id="theme-toggle-btn" class="btn-icon" title="Toggle Light/Dark Theme" style="position: relative;">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
          </button>

          ${user ? `
            <div class="user-profile-badge">
              <div class="avatar-circle">${user.avatar || 'JD'}</div>
              <span class="font-medium text-sm">${user.name}</span>
            </div>
            <button id="logout-btn" class="btn btn-secondary btn-sm" title="Log Out">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              <span>Logout</span>
            </button>
          ` : `
            <a href="login.html" class="btn btn-primary btn-sm">Sign In</a>
          `}
        </div>
      </header>
    `;

    // Bind Theme Button
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Bind Logout Button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => auth.logout());
  }

  // Render Sidebar
  const sidebarContainer = document.getElementById('sidebar-mount');
  if (sidebarContainer) {
    const navItems = [
      { name: 'Dashboard', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>', page: 'dashboard.html' },
      { name: 'Aptitude', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>', page: 'aptitude.html' },
      { name: 'Coding Lab', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>', page: 'coding.html' },
      { name: 'Interviews', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>', page: 'interview.html' },
      { name: 'Analytics', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>', page: 'analytics.html' },
    ];

    sidebarContainer.innerHTML = `
      <aside class="app-sidebar" id="app-sidebar">
        <div class="sidebar-brand">
          <div class="brand-icon">C</div>
          <span class="brand-title">CampusDrive</span>
        </div>
        <nav class="sidebar-nav">
          ${navItems.map(item => `
            <a href="${item.page}" class="nav-link ${currentPage === item.page ? 'active' : ''}">
              <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
              <span>${item.name}</span>
            </a>
          `).join('')}
        </nav>
        <div class="sidebar-user-footer">
          <div class="sidebar-user-avatar">${user ? (user.avatar || 'JD') : 'JD'}</div>
          <div class="sidebar-user-info">
            <p class="sidebar-user-name">${user ? user.name : 'Jane Doe'}</p>
            <p class="sidebar-user-role">${user ? (user.email || 'CS Batch 2024') : 'CS Batch 2024'}</p>
          </div>
        </div>
      </aside>
    `;

    // Mobile Hamburger Toggle setup
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('app-sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.style.display = 'inline-flex';
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', renderNavigation);
