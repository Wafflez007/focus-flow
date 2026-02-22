export const getTasks = () => JSON.parse(localStorage.getItem('focusTasks')) || [];
export const saveTasks = (tasks) => localStorage.setItem('focusTasks', JSON.stringify(tasks));

export const getTheme = () => localStorage.getItem('theme');
export const saveTheme = (theme) => localStorage.setItem('theme', theme);