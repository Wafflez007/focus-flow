export function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  
  const colors = {
    success: 'bg-jade-500 text-white',
    info: 'bg-indigo-500 text-white',
    error: 'bg-persimmon-500 text-white'
  };

  toast.className = `${colors[type]} px-6 py-3 rounded-full shadow-lg shadow-black/20 font-medium text-sm flex items-center gap-2 toast-anim backdrop-blur-md`;
  
  let icon = '';
  if(type === 'success') icon = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`;
  if(type === 'error') icon = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    if(toast.parentNode) toast.remove();
  }, 4000);
}