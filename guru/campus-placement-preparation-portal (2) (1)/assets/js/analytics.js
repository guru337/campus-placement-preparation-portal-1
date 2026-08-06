/**
 * analytics.js - Comprehensive Performance Analytics & Test History Logs
 * Renders SVG/CSS Chart Visualizations, Accuracy Breakdown, and Test Log Modals
 */

import { store } from './store.js';
import { showToast } from './app.js';

export function initAnalytics() {
  const readiness = store.getReadinessScore();
  const history = store.getTestHistory();
  const submissions = store.getCodingSubmissions();

  renderMetricsSummary(readiness);
  renderSubjectBarChart(readiness);
  renderHistoryTable(history, submissions);

  // Bind Export Report
  document.getElementById('export-report-btn')?.addEventListener('click', exportPerformanceReport);
}

function renderMetricsSummary(readiness) {
  const elOverall = document.getElementById('metric-overall');
  const elAptitude = document.getElementById('metric-aptitude');
  const elCoding = document.getElementById('metric-coding');
  const elInterview = document.getElementById('metric-interview');

  if (elOverall) elOverall.textContent = `${readiness.overall}%`;
  if (elAptitude) elAptitude.textContent = `${readiness.aptitude}%`;
  if (elCoding) elCoding.textContent = `${readiness.coding}%`;
  if (elInterview) elInterview.textContent = `${readiness.interview}%`;
}

function renderSubjectBarChart(readiness) {
  const chartContainer = document.getElementById('subject-bar-chart');
  if (!chartContainer) return;

  const subjects = [
    { name: 'Quantitative', score: readiness.aptitude, color: 'var(--brand-primary)' },
    { name: 'Logical Reasoning', score: Math.min(100, readiness.aptitude + 5), color: '#818cf8' },
    { name: 'Verbal Ability', score: Math.max(50, readiness.aptitude - 8), color: '#a78bfa' },
    { name: 'Data Structures', score: readiness.coding, color: 'var(--accent-success)' },
    { name: 'Algorithms', score: Math.min(100, readiness.coding + 2), color: '#34d399' },
    { name: 'Soft Skills / HR', score: readiness.interview, color: 'var(--accent-info)' }
  ];

  chartContainer.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      ${subjects.map(sub => `
        <div>
          <div style="display: flex; justify-content: space-between; font-size: 0.875rem; font-weight: 600; margin-bottom: 0.375rem;">
            <span>${sub.name}</span>
            <span style="color: ${sub.color};">${sub.score}%</span>
          </div>
          <div style="width: 100%; height: 10px; background-color: var(--bg-tertiary); border-radius: var(--radius-full); overflow: hidden;">
            <div style="width: ${sub.score}%; height: 100%; background-color: ${sub.color}; border-radius: var(--radius-full); transition: width 1s ease;"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderHistoryTable(history, submissions) {
  const tableBody = document.getElementById('history-log-table-body');
  if (!tableBody) return;

  const combinedLogs = [
    ...history.map(h => ({
      type: 'Aptitude Test',
      name: h.title,
      score: `${h.score}%`,
      details: `${h.correctAnswers}/${h.totalQuestions} Correct (${h.timeTaken})`,
      date: h.date,
      badge: 'badge-brand',
    })),
    ...submissions.map(s => ({
      type: 'Coding Practice',
      name: s.problemTitle,
      score: s.status,
      details: `Language: ${s.language.toUpperCase()} | Runtime: ${s.runtime}`,
      date: s.date,
      badge: 'badge-success',
    }))
  ];

  tableBody.innerHTML = combinedLogs.map((log, idx) => `
    <tr>
      <td><span class="badge ${log.badge}">${log.type}</span></td>
      <td class="font-medium">${log.name}</td>
      <td class="font-bold">${log.score}</td>
      <td class="text-xs text-muted">${log.details}</td>
      <td class="text-xs">${log.date}</td>
      <td>
        <button class="btn btn-secondary btn-sm review-log-btn" data-idx="${idx}">Review</button>
      </td>
    </tr>
  `).join('');

  tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('.review-log-btn');
    if (btn) {
      const idx = btn.getAttribute('data-idx');
      const item = combinedLogs[idx];
      showToast(`Reviewing ${item.name}: ${item.details}`, 'info');
    }
  });
}

function exportPerformanceReport() {
  const readiness = store.getReadinessScore();
  const user = store.getUserSession();

  const reportData = {
    student: user?.name,
    studentId: user?.id,
    generatedAt: new Date().toISOString(),
    metrics: readiness,
    testHistory: store.getTestHistory(),
    codingSubmissions: store.getCodingSubmissions(),
  };

  const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Placement_Prep_Report_${user?.id || 'STU'}.json`;
  a.click();
  URL.revokeObjectURL(url);

  showToast('Performance report downloaded successfully!', 'success');
}

document.addEventListener('DOMContentLoaded', initAnalytics);
