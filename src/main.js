import './style.css';

// 1. Grab elements from the DOM
const taskInput = document.getElementById('taskInput');
const parseBtn = document.getElementById('parseBtn');
const focusTask = document.getElementById('focusTask');
const focusDate = document.getElementById('focusDate');
const focusPriority = document.getElementById('focusPriority');

// 2. Load the API key securely via Vite
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// 3. Listen for the button click
parseBtn.addEventListener('click', async () => {
  const rawText = taskInput.value.trim();
  if (!rawText) return;

  // Change button state to give the user visual feedback
  parseBtn.textContent = 'Parsing...';
  parseBtn.classList.add('opacity-75', 'cursor-not-allowed');

  try {
    // 4. Send the request to the Gemini API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Analyze this task: "${rawText}". Return a strict JSON object (do not include markdown formatting or code blocks) with three keys: "task" (a clean string of the action), "dueDate" (a logical date/time string, or "Whenever"), and "priority" ("High", "Medium", or "Low" based on the phrasing).`
          }]
        }]
      })
    });

    const data = await response.json();
    
    // 5. Extract the text response from Gemini's nested JSON structure
    const aiResponse = data.candidates[0].content.parts[0].text;
    
    // Parse the AI's string into an actual JavaScript object
    const parsedTaskInfo = JSON.parse(aiResponse);

    // 1. Update the text content dynamically
    focusTask.textContent = parsedTaskInfo.task;
    focusDate.textContent = `Due: ${parsedTaskInfo.dueDate}`;
    focusPriority.textContent = `${parsedTaskInfo.priority} Priority`;

    // 2. Dynamically change the Tailwind classes based on Priority
    // First, reset the pill to its base classes
    focusPriority.className = 'px-3 py-1 text-xs font-bold rounded-full border transition-colors';

    // Then, inject the specific full-string color classes
    const priorityLevel = parsedTaskInfo.priority.toLowerCase();
    
    if (priorityLevel === 'high') {
      focusPriority.classList.add('bg-persimmon-600/20', 'text-persimmon-600', 'border-persimmon-600/30');
    } else if (priorityLevel === 'medium') {
      // Using a warm yellow for medium
      focusPriority.classList.add('bg-yellow-500/20', 'text-yellow-500', 'border-yellow-500/30');
    } else {
      // Using our custom jade color for low/standard priority
      focusPriority.classList.add('bg-jade-500/20', 'text-jade-500', 'border-jade-500/30');
    }
    
    // Log it to prove it works!
    console.log("Success! AI Parsed Data:", parsedTaskInfo);
    
    // 6. Reset the UI
    taskInput.value = '';
    parseBtn.textContent = 'Parse';
    parseBtn.classList.remove('opacity-75', 'cursor-not-allowed');

  } catch (error) {
    console.error("Failed to parse task:", error);
    parseBtn.textContent = 'Error! Check Console';
    parseBtn.classList.replace('bg-jade-500', 'bg-red-500');
  }
});