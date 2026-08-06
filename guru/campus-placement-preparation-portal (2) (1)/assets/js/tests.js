/**
 * tests.js - Aptitude Test Engine
 * Live Test Interface with Timer, Question Palette, Flagging, Auto-submit & Detailed Results
 */

import { store } from './store.js';
import { showToast } from './app.js';

let allQuestions = [];
let filteredQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {}; // { questionId: selectedOptionIndex }
let flaggedQuestions = new Set();
let timerInterval = null;
let secondsRemaining = 15 * 60; // 15 Minutes

export function initAptitude() {
  allQuestions = store.getAptitudeQuestions();
  filteredQuestions = [...allQuestions];

  // Render Initial Category Cards and Question Selector
  renderCategoryFilter();
  renderQuestionList();

  // Bind Start Test Modal Trigger
  const startBtn = document.getElementById('start-test-btn');
  if (startBtn) {
    startBtn.addEventListener('click', startLiveTest);
  }
}

function renderCategoryFilter() {
  const filterContainer = document.getElementById('category-filter-container');
  if (!filterContainer) return;

  const categories = ['All', 'Quantitative', 'Logical Reasoning', 'Verbal', 'Technical'];

  filterContainer.innerHTML = categories.map(cat => `
    <button class="btn btn-secondary filter-btn ${cat === 'All' ? 'active' : ''}" data-category="${cat}">
      ${cat}
    </button>
  `).join('');

  filterContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      filteredQuestions = cat === 'All' ? [...allQuestions] : allQuestions.filter(q => q.category === cat);
      renderQuestionList();
    }
  });
}

function renderQuestionList() {
  const listContainer = document.getElementById('questions-overview-list');
  if (!listContainer) return;

  listContainer.innerHTML = filteredQuestions.map((q, idx) => `
    <div class="card" style="padding: 1rem; margin-bottom: 0.75rem; display: flex; align-items: center; justify-content: space-between;">
      <div>
        <span class="badge badge-brand mb-1">${q.category}</span>
        <div class="font-medium text-sm mt-1">Q${idx + 1}. ${q.question}</div>
      </div>
      <button class="btn btn-outline btn-sm practice-single-btn" data-id="${q.id}">Practice</button>
    </div>
  `).join('');
}

// Start Live Test Interface
function startLiveTest() {
  currentQuestionIndex = 0;
  userAnswers = {};
  flaggedQuestions.clear();
  secondsRemaining = 15 * 60;

  const modal = document.getElementById('test-modal');
  if (modal) {
    modal.classList.add('show');
    startTimer();
    renderQuestionPane();
    renderQuestionPalette();
  }
}

function startTimer() {
  clearInterval(timerInterval);
  const timerDisplay = document.getElementById('test-timer-display');

  timerInterval = setInterval(() => {
    secondsRemaining--;
    if (secondsRemaining <= 0) {
      clearInterval(timerInterval);
      showToast('Time is up! Auto-submitting test...', 'warning');
      submitTest();
      return;
    }

    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
  }, 1000);
}

function renderQuestionPane() {
  const pane = document.getElementById('question-pane');
  if (!pane || allQuestions.length === 0) return;

  const q = allQuestions[currentQuestionIndex];
  const selected = userAnswers[q.id];
  const isFlagged = flaggedQuestions.has(q.id);

  pane.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
      <span class="badge badge-brand">Question ${currentQuestionIndex + 1} of ${allQuestions.length}</span>
      <button id="flag-btn" class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-secondary'}">
        ${isFlagged ? '🚩 Flagged' : '🏳 Flag for Review'}
      </button>
    </div>

    <h3 class="text-lg font-semibold mb-4">${q.question}</h3>

    <div class="options-list">
      ${q.options.map((opt, idx) => `
        <label class="option-item ${selected === idx ? 'selected' : ''}" data-idx="${idx}">
          <input type="radio" name="q-opt" class="option-radio" ${selected === idx ? 'checked' : ''}>
          <span><strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}</span>
        </label>
      `).join('')}
    </div>

    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 1.5rem; pt-4; border-top: 1px solid var(--border-color);">
      <button id="clear-choice-btn" class="btn btn-secondary btn-sm">Clear Choice</button>
      <div style="display: flex; gap: 0.5rem;">
        <button id="prev-q-btn" class="btn btn-secondary" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
        ${currentQuestionIndex === allQuestions.length - 1 ? `
          <button id="submit-test-btn" class="btn btn-primary">Submit Test</button>
        ` : `
          <button id="next-q-btn" class="btn btn-primary">Next</button>
        `}
      </div>
    </div>
  `;

  // Bind option selections
  pane.querySelectorAll('.option-item').forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.getAttribute('data-idx'));
      userAnswers[q.id] = idx;
      renderQuestionPane();
      renderQuestionPalette();
    });
  });

  // Bind Buttons
  document.getElementById('flag-btn')?.addEventListener('click', () => {
    if (flaggedQuestions.has(q.id)) {
      flaggedQuestions.delete(q.id);
    } else {
      flaggedQuestions.add(q.id);
    }
    renderQuestionPane();
    renderQuestionPalette();
  });

  document.getElementById('clear-choice-btn')?.addEventListener('click', () => {
    delete userAnswers[q.id];
    showToast('Choice cleared', 'info', 1500);
    renderQuestionPane();
    renderQuestionPalette();
  });

  document.getElementById('prev-q-btn')?.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuestionPane();
      renderQuestionPalette();
    }
  });

  document.getElementById('next-q-btn')?.addEventListener('click', () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuestionPane();
      renderQuestionPalette();
    }
  });

  document.getElementById('submit-test-btn')?.addEventListener('click', confirmSubmitTest);
}

function renderQuestionPalette() {
  const palette = document.getElementById('question-palette');
  if (!palette) return;

  palette.innerHTML = allQuestions.map((q, idx) => {
    let statusClass = '';
    if (idx === currentQuestionIndex) statusClass = 'current';
    else if (flaggedQuestions.has(q.id)) statusClass = 'flagged';
    else if (userAnswers[q.id] !== undefined) statusClass = 'answered';

    return `
      <button class="palette-btn ${statusClass}" data-idx="${idx}">
        ${idx + 1}
      </button>
    `;
  }).join('');

  palette.querySelectorAll('.palette-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentQuestionIndex = parseInt(btn.getAttribute('data-idx'));
      renderQuestionPane();
      renderQuestionPalette();
    });
  });
}

function confirmSubmitTest() {
  if (confirm('Are you sure you want to submit your test?')) {
    submitTest();
  }
}

function submitTest() {
  clearInterval(timerInterval);

  let correctCount = 0;
  allQuestions.forEach(q => {
    if (userAnswers[q.id] === q.answer) {
      correctCount++;
    }
  });

  const scorePercentage = Math.round((correctCount / allQuestions.length) * 100);

  // Save to Store
  store.saveTestResult({
    title: 'Aptitude Diagnostic Assessment',
    score: scorePercentage,
    totalQuestions: allQuestions.length,
    correctAnswers: correctCount,
    timeTaken: `${Math.floor((15 * 60 - secondsRemaining) / 60)}m ${(15 * 60 - secondsRemaining) % 60}s`,
  });

  showToast(`Test Submitted! Score: ${scorePercentage}%`, 'success');

  // Show Results Modal
  const modal = document.getElementById('test-modal');
  if (modal) modal.classList.remove('show');

  const resultModal = document.getElementById('result-modal');
  if (resultModal) {
    resultModal.classList.add('show');
    document.getElementById('res-score-pct').textContent = `${scorePercentage}%`;
    document.getElementById('res-correct-text').textContent = `${correctCount} / ${allQuestions.length}`;
  }
}

document.addEventListener('DOMContentLoaded', initAptitude);
