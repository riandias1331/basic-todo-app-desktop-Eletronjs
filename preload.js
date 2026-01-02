const { contextBridge, ipcRenderer } = require('electron');

// Exponha APIs seguras para o processo de renderização
contextBridge.exposeInMainWorld('electronAPI', {
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  
  // Funções para armazenamento local
  saveTasks: (tasks) => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  },
  
  loadTasks: () => {
    const tasks = localStorage.getItem('todo-tasks');
    return tasks ? JSON.parse(tasks) : [];
  },
  
  // Funções para notificações (apenas se permitido)
  showNotification: (title, body) => {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  }
});