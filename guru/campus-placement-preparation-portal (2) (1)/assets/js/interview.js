/**
 * interview.js - AI Mock Interview Simulator & Company FAQ Hub
 * Features WebCam Stream/Preview, Speech Synthesis Text-to-Voice Prompt, Transcript Recording & AI Evaluation
 */

import { store } from './store.js';
import { showToast } from './app.js';

let currentRound = 'Technical';
let isRecording = false;
let mediaStream = null;
let speechRecognition = null;

const INTERVIEW_QUESTIONS = {
  Technical: [
    "Can you explain the difference between Process and Thread in Operating Systems, and how context switching works?",
    "Explain how a Hash Map works under the hood and how hash collisions are handled.",
    "What are ACID properties in Database Management Systems? Give a real-world example."
  ],
  Behavioral: [
    "Tell me about a time when you faced a conflict while working in a team project. How did you resolve it?",
    "Describe a challenging bug or technical obstacle you encountered recently and how you overcame it.",
    "Where do you see yourself in 3 years in terms of professional and technical growth?"
  ],
  HR: [
    "Walk me through your resume and highlight your top engineering projects.",
    "Why do you want to join our company, and what unique skills do you bring to the table?",
    "Are you comfortable with relocating or working in night shifts if required?"
  ]
};

const COMPANY_FAQS = [
  {
    company: 'Amazon',
    logo: 'A',
    questions: [
      { q: 'What are Amazon Leadership Principles?', a: 'Amazon evaluates heavily on 16 Leadership Principles including Customer Obsession, Ownership, Bias for Action, and Deliver Results.' },
      { q: 'Common Technical Topics?', a: 'Focus on Data Structures (Trees, Graphs, HashTables), System Design fundamentals, and OOPS principles.' }
    ]
  },
  {
    company: 'TCS Digital',
    logo: 'T',
    questions: [
      { q: 'What is the structure of TCS Digital interview?', a: 'Consists of Advanced Quantitative Aptitude, Coding Round (2 problem statements), and a combined Technical + HR round.' },
      { q: 'Key topics for Technical round?', a: 'Core Java, Python, SQL queries, DBMS normalization, and Web Development basics.' }
    ]
  },
  {
    company: 'Google',
    logo: 'G',
    questions: [
      { q: 'How to prepare for Google coding interviews?', a: 'Master Algorithmic efficiency, Dynamic Programming, Graph algorithms (BFS/DFS), and clean code modularity.' },
      { q: 'What is "Googleyness"?', a: 'Doing the right thing, striving for excellence, collaboration, and adapting to ambiguity.' }
    ]
  }
];

export function initInterview() {
  renderRoundSelector();
  renderQuestionCard();
  renderCompanyFAQs();
  setupCameraPreview();

  // Bind Listen to Question (Text-to-Speech)
  document.getElementById('speak-question-btn')?.addEventListener('click', speakCurrentQuestion);

  // Bind Record Answer Toggle
  document.getElementById('record-answer-btn')?.addEventListener('click', toggleRecording);

  // Bind Submit Answer
  document.getElementById('submit-answer-btn')?.addEventListener('click', submitInterviewAnswer);
}

function renderRoundSelector() {
  const container = document.getElementById('interview-round-selector');
  if (!container) return;

  const rounds = ['Technical', 'Behavioral', 'HR'];

  container.innerHTML = rounds.map(r => `
    <button class="btn ${r === currentRound ? 'btn-primary' : 'btn-secondary'} round-btn" data-round="${r}">
      ${r} Round
    </button>
  `).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.round-btn');
    if (btn) {
      currentRound = btn.getAttribute('data-round');
      renderRoundSelector();
      renderQuestionCard();
    }
  });
}

function renderQuestionCard() {
  const card = document.getElementById('ai-question-card');
  if (!card) return;

  const questions = INTERVIEW_QUESTIONS[currentRound] || INTERVIEW_QUESTIONS.Technical;
  const questionText = questions[0];

  card.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
      <span class="badge badge-brand">${currentRound} Round Question</span>
      <span class="text-xs text-muted">AI Interviewer v2.4</span>
    </div>
    <h3 class="text-lg font-semibold" id="active-question-text">${questionText}</h3>
  `;
}

// Speak Question using Web Speech Synthesis API
function speakCurrentQuestion() {
  const questionText = document.getElementById('active-question-text')?.textContent;
  if (!questionText) return;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop ongoing speech
    const utterance = new SpeechSynthesisUtterance(questionText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
    showToast('🔊 Speaking question aloud...', 'info', 2000);
  } else {
    showToast('Text-to-Speech is not supported in this browser.', 'warning');
  }
}

// Camera Preview Toggle
async function setupCameraPreview() {
  const videoElem = document.getElementById('webcam-video');
  const toggleBtn = document.getElementById('toggle-webcam-btn');

  if (toggleBtn && videoElem) {
    toggleBtn.addEventListener('click', async () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
        mediaStream = null;
        videoElem.srcObject = null;
        toggleBtn.textContent = 'Enable Camera';
        showToast('Camera turned off', 'info');
      } else {
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          videoElem.srcObject = mediaStream;
          toggleBtn.textContent = 'Disable Camera';
          showToast('Camera and Microphone connected!', 'success');
        } catch (err) {
          showToast('Could not access camera/microphone. (Simulated feed active)', 'warning');
        }
      }
    });
  }
}

// Toggle Recording / Speech Recognition
function toggleRecording() {
  const btn = document.getElementById('record-answer-btn');
  const transcriptArea = document.getElementById('answer-transcript-box');
  const waveform = document.getElementById('audio-waveform-bar');

  if (!isRecording) {
    isRecording = true;
    if (btn) btn.innerHTML = '🛑 Stop Recording';
    if (waveform) waveform.style.display = 'flex';

    showToast('🎤 Voice recording started... Speak clearly into your microphone.', 'info');

    // Speech Recognition fallback
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      speechRecognition = new SpeechRecognition();
      speechRecognition.continuous = true;
      speechRecognition.interimResults = true;

      speechRecognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcriptArea) transcriptArea.value = transcript;
      };

      speechRecognition.start();
    } else {
      // Simulation text generator
      let sampleAnswer = "I believe the primary difference between a process and a thread is that a process has its own dedicated virtual memory address space, whereas threads within the same process share memory. Context switching between threads is faster due to shared memory space.";
      let idx = 0;
      const interval = setInterval(() => {
        if (!isRecording) {
          clearInterval(interval);
          return;
        }
        if (transcriptArea) {
          transcriptArea.value = sampleAnswer.substring(0, idx);
          idx += 5;
          if (idx > sampleAnswer.length) clearInterval(interval);
        }
      }, 100);
    }

  } else {
    isRecording = false;
    if (btn) btn.innerHTML = '🎙 Record Answer';
    if (waveform) waveform.style.display = 'none';
    if (speechRecognition) speechRecognition.stop();
    showToast('Recording stopped. Review your response below.', 'success');
  }
}

function submitInterviewAnswer() {
  const transcriptArea = document.getElementById('answer-transcript-box');
  const text = transcriptArea?.value || '';

  if (text.length < 15) {
    showToast('Please record or type a more complete answer before submitting.', 'warning');
    return;
  }

  // Simulate AI Analysis
  const feedbackModal = document.getElementById('feedback-modal');
  if (feedbackModal) {
    feedbackModal.classList.add('show');
    document.getElementById('feedback-comm-score').textContent = '92%';
    document.getElementById('feedback-tech-score').textContent = '88%';
  }

  store.saveInterviewRecord({
    round: currentRound,
    score: 90,
    feedback: 'Strong articulation of memory spaces and context switching overhead.',
  });

  showToast('Interview response evaluated successfully!', 'success');
}

function renderCompanyFAQs() {
  const container = document.getElementById('company-faq-container');
  if (!container) return;

  container.innerHTML = COMPANY_FAQS.map((comp, idx) => `
    <div class="card mb-3" style="margin-bottom: 0.75rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; cursor: pointer;" class="faq-header" data-idx="${idx}">
        <div class="company-badge">
          <div class="company-icon">${comp.logo}</div>
          <span class="font-semibold">${comp.company} Placement FAQ</span>
        </div>
        <span class="text-muted font-bold">▼</span>
      </div>
      <div class="faq-body" id="faq-body-${idx}" style="display: none; margin-top: 1rem; pt-3; border-top: 1px solid var(--border-color);">
        ${comp.questions.map(q => `
          <div class="mb-3">
            <div class="font-semibold text-sm text-brand">Q: ${q.q}</div>
            <div class="text-sm text-secondary">${q.a}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.addEventListener('click', (e) => {
    const header = e.target.closest('.faq-header');
    if (header) {
      const idx = header.getAttribute('data-idx');
      const body = document.getElementById(`faq-body-${idx}`);
      if (body) {
        body.style.display = body.style.display === 'none' ? 'block' : 'none';
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', initInterview);
