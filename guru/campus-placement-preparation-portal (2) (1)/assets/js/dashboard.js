/**
 * dashboard.js - Student Dashboard Logic
 * Handles Readiness Score Gauge Animation, Campus Drives Table, and Quick Jump Cards
 */

import { store } from './store.js';
import { showToast } from './app.js';

export function initDashboard() {
  const user = store.getUserSession();
  if (!user) return;

  // 1. Welcome Header
  const welcomeTitle = document.getElementById('welcome-title');
  if (welcomeTitle) {
    const hours = new Date().getHours();
    const greeting = hours < 12 ? 'Good Morning' : hours < 18 ? 'Good Afternoon' : 'Good Evening';
    welcomeTitle.textContent = `${greeting}, ${user.name}! 👋`;
  }

  // 2. Readiness Score Calculation & Circular Gauge Animation
  const stats = store.getReadinessScore();
  const gaugeText = document.getElementById('gauge-percentage');
  const gaugeFill = document.getElementById('gauge-circle-fill');

  if (gaugeText && gaugeFill) {
    let currentVal = 0;
    const targetVal = stats.overall;
    gaugeText.textContent = `${targetVal}%`;

    // Calculate stroke-dashoffset (Circle circumference ~ 440)
    const offset = 440 - (440 * targetVal) / 100;
    setTimeout(() => {
      gaugeFill.style.strokeDashoffset = offset;
    }, 100);
  }

  // 3. Quick Stats Grid
  const elTests = document.getElementById('stat-tests');
  const elCoding = document.getElementById('stat-coding');
  const elInterview = document.getElementById('stat-interview');
  const elDays = document.getElementById('stat-days');

  if (elTests) elTests.textContent = stats.testsTaken;
  if (elCoding) elCoding.textContent = stats.codingSolved;
  if (elInterview) elInterview.textContent = `${stats.interview}%`;
  if (elDays) elDays.textContent = '18 Days';

  // 4. Render Active Campus Drives Table
  renderDrivesTable();
}

function renderDrivesTable() {
  const tableBody = document.getElementById('drives-table-body');
  if (!tableBody) return;

  const drives = store.getDrives();

  tableBody.innerHTML = drives.map(drive => {
    const statusBadges = {
      Eligible: 'badge-info',
      Applied: 'badge-brand',
      Shortlisted: 'badge-success',
      'Interview Scheduled': 'badge-warning',
    };

    return `
      <tr>
        <td>
          <div class="company-badge">
            <div class="company-icon">${drive.logo}</div>
            <div>
              <div class="font-semibold text-primary">${drive.company}</div>
              <div class="text-xs text-muted">${drive.type}</div>
            </div>
          </div>
        </td>
        <td class="font-medium">${drive.role}</td>
        <td class="font-bold text-brand">${drive.ctc}</td>
        <td>${drive.deadline}</td>
        <td>
          <span class="badge ${statusBadges[drive.status] || 'badge-brand'}">${drive.status}</span>
        </td>
        <td>
          ${drive.status === 'Eligible' ? `
            <button class="btn btn-primary btn-sm apply-drive-btn" data-id="${drive.id}">Apply Now</button>
          ` : `
            <button class="btn btn-secondary btn-sm" disabled style="opacity: 0.7;">Applied</button>
          `}
        </td>
      </tr>
    `;
  }).join('');

  // Event Delegation for Application Buttons
  tableBody.addEventListener('click', (e) => {
    const target = e.target.closest('.apply-drive-btn');
    if (target) {
      const driveId = target.getAttribute('data-id');
      store.updateDriveStatus(driveId, 'Applied');
      showToast('Application submitted successfully!', 'success');
      renderDrivesTable();
    }
  });
}

document.addEventListener('DOMContentLoaded', initDashboard);
