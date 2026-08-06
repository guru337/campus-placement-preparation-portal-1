/**
 * auth.js - Authentication & Route Guard Manager
 * Controls user authentication state, route protection, and session persistence
 */

import { store } from './store.js';

// Protected Pages that require active user session
const PROTECTED_PAGES = [
  'dashboard.html',
  'aptitude.html',
  'coding.html',
  'interview.html',
  'analytics.html'
];

export const auth = {
  // Initialize Route Guard checks
  init() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentUser = store.getUserSession();

    // Check if accessing protected page without auth
    if (PROTECTED_PAGES.includes(currentPage) && !currentUser) {
      window.location.href = 'login.html';
      return false;
    }

    // Redirect to dashboard if logged in and accessing login page
    if (currentPage === 'login.html' && currentUser) {
      window.location.href = 'dashboard.html';
      return false;
    }

    return true;
  },

  // Perform Sign In
  login(email, password, rememberMe = false) {
    if (!email || !password) {
      throw new Error('Please fill in both email and password.');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Please enter a valid email address.');
    }

    // Generate authenticated session
    const user = {
      id: 'STU' + Math.floor(100000 + Math.random() * 900000),
      name: email.split('@')[0].replace('.', ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase()),
      email: email,
      role: 'Computer Science & Engineering',
      batch: 'Batch of 2025',
      avatar: email.substring(0, 2).toUpperCase(),
      token: 'jwt-auth-token-' + Date.now(),
    };

    store.setUserSession(user);
    return user;
  },

  // Perform Sign Up
  register(name, email, studentId, password) {
    if (!name || !email || !studentId || !password) {
      throw new Error('Please complete all required fields.');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    const user = {
      id: studentId,
      name: name,
      email: email,
      role: 'Computer Science & Engineering',
      batch: 'Batch of 2025',
      avatar: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      token: 'jwt-auth-token-' + Date.now(),
    };

    store.setUserSession(user);
    return user;
  },

  // Perform Logout
  logout() {
    store.clearUserSession();
    window.location.href = 'login.html';
  }
};

// Execute route check on script load
auth.init();
