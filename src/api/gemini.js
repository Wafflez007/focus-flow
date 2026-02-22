const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

async function fetchWithRetry(url, options, maxRetries = 5) {
  let delay = 1000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; 
    }
  }
}

export async function parseTaskWithAI(rawText) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Analyze this task: "${rawText}". Return a strict JSON object (no markdown) with keys: "task", "dueDate" (short string, e.g., "Today", "Tomorrow", "Next Friday"), and "priority" ("High", "Medium", or "Low").` }] }],
    generationConfig: { responseMimeType: "application/json" }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return JSON.parse(data.candidates[0].content.parts[0].text);
}

export async function prioritizeTasksWithAI(tasks) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Here is a JSON array of tasks: ${JSON.stringify(tasks)}. Re-order these tasks so the most urgent and important ones are at the beginning. Consider the "dueDate" and "priority". Return ONLY a valid JSON array of objects with the exact same keys, but sorted.` }] }],
    generationConfig: { responseMimeType: "application/json" }
  };

  const data = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return JSON.parse(data.candidates[0].content.parts[0].text);
}