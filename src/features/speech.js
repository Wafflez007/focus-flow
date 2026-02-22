import { showToast } from '../utils/ui.js';

export function initSpeechRecognition(taskInput, parseBtn, micBtn, recordingDot) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    micBtn.addEventListener('click', () => {
      recognition.start();
      micBtn.classList.add('text-persimmon-400');
      recordingDot.classList.remove('hidden');
      taskInput.placeholder = "Listening...";
    });

    recognition.addEventListener('result', (event) => {
      const transcript = event.results[0][0].transcript;
      taskInput.value = transcript;
      parseBtn.click();
    });

    const resetMicUI = () => {
      micBtn.classList.remove('text-persimmon-400');
      recordingDot.classList.add('hidden');
      taskInput.placeholder = "Type a task, e.g., 'Finish Q3 report by Friday'";
    };

    recognition.addEventListener('end', resetMicUI);
    recognition.addEventListener('error', resetMicUI);
  } else {
    micBtn.addEventListener('click', () => {
      showToast("Voice recognition not supported in this browser.", "error");
    });
  }
}