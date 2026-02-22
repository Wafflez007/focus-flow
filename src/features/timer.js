import { showToast } from '../utils/ui.js';

export function initTimer() {
  const timerDisplay = document.getElementById('timerDisplay');
  const startTimerBtn = document.getElementById('startTimerBtn');
  const resetTimerBtn = document.getElementById('resetTimerBtn');

  let timerInterval;
  let timeLeft = 25 * 60;
  let isRunning = false;

  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  function toggleTimer() {
    if (isRunning) {
      clearInterval(timerInterval);
      startTimerBtn.innerHTML = '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Start';
      startTimerBtn.classList.replace('bg-yellow-500', 'bg-jade-500');
      startTimerBtn.classList.replace('hover:bg-yellow-400', 'hover:bg-jade-400');
      isRunning = false;
    } else {
      timerInterval = setInterval(() => {
        if (timeLeft > 0) {
          timeLeft--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isRunning = false;
          showToast("Focus session complete! Time for a break.", "success");
          resetTimer(); 
        }
      }, 1000);
      startTimerBtn.innerHTML = '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> Pause';
      startTimerBtn.classList.replace('bg-jade-500', 'bg-yellow-500');
      startTimerBtn.classList.replace('hover:bg-jade-400', 'hover:bg-yellow-400');
      isRunning = true;
    }
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 25 * 60;
    isRunning = false;
    updateTimerDisplay();
    startTimerBtn.innerHTML = '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Start';
    if(startTimerBtn.classList.contains('bg-yellow-500')) {
       startTimerBtn.classList.replace('bg-yellow-500', 'bg-jade-500');
       startTimerBtn.classList.replace('hover:bg-yellow-400', 'hover:bg-jade-400');
    }
  }

  startTimerBtn.addEventListener('click', toggleTimer);
  resetTimerBtn.addEventListener('click', resetTimer);
  updateTimerDisplay();
}