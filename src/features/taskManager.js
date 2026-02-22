import { getTasks, saveTasks } from '../utils/storage.js';
import { showToast } from '../utils/ui.js';
import { parseTaskWithAI, prioritizeTasksWithAI } from '../api/gemini.js';

export function initTaskManager() {
  let tasks = getTasks();
  
  const taskInput = document.getElementById('taskInput');
  const parseBtn = document.getElementById('parseBtn');
  const prioritizeBtn = document.getElementById('prioritizeBtn');
  const taskListEl = document.getElementById('taskList');
  const focusTask = document.getElementById('focusTask');
  const focusDate = document.getElementById('focusDate');
  const focusPriority = document.getElementById('focusPriority');
  const emptyState = document.getElementById('emptyState');

  function renderTasks() {
    saveTasks(tasks);
    
    // Handle Top Task
    if (tasks.length > 0) {
      const topTask = tasks[0];
      focusTask.textContent = topTask.task;
      focusDate.textContent = `Target: ${topTask.dueDate}`;
      focusPriority.textContent = `${topTask.priority}`;
      
      focusPriority.className = 'ml-2 px-3 py-1 text-xs font-bold rounded-full border backdrop-blur-md transition-colors shadow-sm';
      const pLevel = topTask.priority.toLowerCase();
      
      if (pLevel === 'high') focusPriority.classList.add('bg-persimmon-500/20', 'text-persimmon-400', 'border-persimmon-500/30');
      else if (pLevel === 'medium') focusPriority.classList.add('bg-yellow-500/20', 'text-yellow-400', 'border-yellow-500/30');
      else focusPriority.classList.add('bg-jade-500/20', 'text-jade-400', 'border-jade-500/30');

      if(tasks.length > 1) prioritizeBtn.classList.remove('hidden');
      else prioritizeBtn.classList.add('hidden');
    } else {
      focusTask.textContent = "All caught up!";
      focusDate.textContent = "Add a task below to let AI plan your day.";
      focusPriority.textContent = "No Priority";
      focusPriority.className = 'ml-2 px-3 py-1 text-xs font-bold rounded-full border border-white/10 text-slate-400 bg-white/5 backdrop-blur-md';
      prioritizeBtn.classList.add('hidden');
    }

    // Handle Task List
    taskListEl.innerHTML = '';
    if (tasks.length <= 1) emptyState.classList.remove('hidden');
    else emptyState.classList.add('hidden');

    tasks.forEach((t, i) => {
      if (i === 0) return;

      const li = document.createElement('li');
      li.className = "task-enter group bg-black/40 hover:bg-black/60 border border-white/5 hover:border-white/10 p-4 rounded-2xl flex items-start gap-4 transition-all cursor-default relative overflow-hidden";
      
      let accentColor = 'bg-jade-500';
      if(t.priority.toLowerCase() === 'high') accentColor = 'bg-persimmon-500';
      if(t.priority.toLowerCase() === 'medium') accentColor = 'bg-yellow-500';

      li.innerHTML = `
        <div class="absolute left-0 top-0 bottom-0 w-1 ${accentColor} opacity-75 group-hover:opacity-100 transition-opacity"></div>
        <button data-index="${i}" class="complete-btn shrink-0 w-6 h-6 rounded-full border-2 border-slate-500 group-hover:border-jade-500 flex items-center justify-center text-transparent hover:bg-jade-500/20 hover:text-jade-400 transition-all mt-0.5 cursor-pointer">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </button>
        <div class="flex-1 min-w-0">
           <h4 class="text-slate-200 font-medium truncate">${t.task}</h4>
           <div class="flex items-center gap-3 mt-1.5">
             <span class="flex items-center gap-1 text-xs text-slate-500">
               <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
               ${t.dueDate}
             </span>
           </div>
        </div>
        <button data-index="${i}" class="delete-btn shrink-0 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-persimmon-400 transition-all p-2 rounded-lg hover:bg-white/5 cursor-pointer" title="Delete Task">
           <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </button>
      `;
      taskListEl.appendChild(li);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        tasks.splice(e.target.getAttribute('data-index'), 1);
        renderTasks();
      });
    });

    document.querySelectorAll('.complete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.currentTarget.getAttribute('data-index');
        const taskEl = e.currentTarget.closest('li');
        taskEl.classList.add('opacity-50', 'scale-95');
        setTimeout(() => {
           tasks.splice(idx, 1);
           renderTasks();
           showToast("Task completed!");
        }, 200);
      });
    });
  }

  // Initial render
  renderTasks();

  // Parse Action
  parseBtn.addEventListener('click', async () => {
    const rawText = taskInput.value.trim();
    if (!rawText) return;

    const originalHTML = parseBtn.innerHTML;
    parseBtn.innerHTML = `<svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Parsing`;
    parseBtn.classList.add('opacity-75', 'cursor-wait');
    taskInput.disabled = true;

    try {
      const parsedTaskInfo = await parseTaskWithAI(rawText);
      tasks.push(parsedTaskInfo);
      renderTasks();
      taskInput.value = '';
      showToast("Task added successfully.");
    } catch (error) {
      console.error(error);
      showToast("Failed to parse task via AI.", "error");
    } finally {
      parseBtn.innerHTML = originalHTML;
      parseBtn.classList.remove('opacity-75', 'cursor-wait');
      taskInput.disabled = false;
      taskInput.focus();
    }
  });

  taskInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') parseBtn.click();
  });

  // Prioritize Action
  prioritizeBtn.addEventListener('click', async () => {
    if(tasks.length < 2) return;

    const originalHTML = prioritizeBtn.innerHTML;
    prioritizeBtn.innerHTML = `<svg class="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sorting...`;
    prioritizeBtn.classList.add('opacity-50', 'pointer-events-none');

    try {
      tasks = await prioritizeTasksWithAI(tasks);
      renderTasks();
      showToast("Tasks intelligently reorganized.", "info");
    } catch (error) {
      console.error("Sorting failed:", error);
      showToast("Failed to sort tasks.", "error");
    } finally {
      prioritizeBtn.innerHTML = originalHTML;
      prioritizeBtn.classList.remove('opacity-50', 'pointer-events-none');
    }
  });
}