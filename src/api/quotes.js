export async function fetchQuote(quoteTextEl, quoteAuthorEl) {
  try {
    const targetUrl = encodeURIComponent('https://zenquotes.io/api/random');
    const response = await fetch(`https://api.allorigins.win/get?url=${targetUrl}`);
    
    if (!response.ok) throw new Error('Network error');
    
    const rawData = await response.json();
    const data = JSON.parse(rawData.contents);
    
    quoteTextEl.innerHTML = `&ldquo;${data[0].q}&rdquo;`;
    quoteAuthorEl.innerHTML = `<span class="w-6 h-px bg-persimmon-400/50 block"></span> ${data[0].a}`;
    
  } catch (error) {
    quoteTextEl.innerHTML = "&ldquo;The tragedy of life is what dies inside a man while he lives.&rdquo;";
    quoteAuthorEl.innerHTML = `<span class="w-6 h-px bg-persimmon-400/50 block"></span> Albert Schweitzer`;
  }
}