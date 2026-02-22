import './style.css'; 
import { initTheme } from './features/theme.js';
import { initTimer } from './features/timer.js';
import { initSpeechRecognition } from './features/speech.js';
import { initTaskManager } from './features/taskManager.js';
import { fetchQuote } from './api/quotes.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize core features
  initTheme();
  initTimer();
  initTaskManager();

  // Initialize Quotes
  const quoteText = document.getElementById('quoteText');
  const quoteAuthor = document.getElementById('quoteAuthor');
  fetchQuote(quoteText, quoteAuthor);

  // Initialize Speech Recognition
  const taskInput = document.getElementById('taskInput');
  const parseBtn = document.getElementById('parseBtn');
  const micBtn = document.getElementById('micBtn');
  const recordingDot = document.getElementById('recordingDot');
  initSpeechRecognition(taskInput, parseBtn, micBtn, recordingDot);
});