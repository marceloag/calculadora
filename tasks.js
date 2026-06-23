/* tasks.js - lista de tareas encapsulada
   - Añadir tareas
   - Marcar completadas
   - Eliminar tareas
   - Persistencia con localStorage
*/
(function(){
  const STORAGE_KEY = 'tasks-list-v1';

  // Elementos DOM
  const input = document.getElementById('task-input');
  const addBtn = document.getElementById('add-task');
  const list = document.getElementById('task-list');

  // Estado en memoria
  let tasks = [];

  function uid() {
    return String(Date.now()) + String(Math.floor(Math.random() * 1000));
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      tasks = raw ? JSON.parse(raw) : [];
    } catch (e) {
      tasks = [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      // Silenciar: si falla, dejamos en memoria.
    }
  }

  function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    const btnComplete = document.createElement('button');
    btnComplete.className = 'task-complete';
    btnComplete.setAttribute('aria-label', task.completed ? 'Marcar no completada' : 'Marcar completada');
    btnComplete.textContent = task.completed ? '✅' : '⬜';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    const btnDelete = document.createElement('button');
    btnDelete.className = 'task-delete';
    btnDelete.setAttribute('aria-label', 'Eliminar tarea');
    btnDelete.textContent = '🗑️';

    li.appendChild(btnComplete);
    li.appendChild(span);
    li.appendChild(btnDelete);
    return li;
  }

  function render() {
    list.innerHTML = '';
    tasks.forEach(t => list.appendChild(createTaskElement(t)));
  }

  function addTask(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return;
    const task = { id: uid(), text: trimmed, completed: false, createdAt: Date.now() };
    tasks.unshift(task);
    save();
    render();
    input.value = '';
    input.focus();
  }

  function toggleComplete(id) {
    const t = tasks.find(x => x.id === id);
    if (!t) return;
    t.completed = !t.completed;
    save();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(x => x.id !== id);
    save();
    render();
  }

  // Delegación de eventos en la lista
  list.addEventListener('click', (e) => {
    const li = e.target.closest('.task-item');
    if (!li) return;
    const id = li.dataset.id;
    if (e.target.classList.contains('task-complete')) {
      toggleComplete(id);
    } else if (e.target.classList.contains('task-delete')) {
      deleteTask(id);
    }
  });

  // Añadir con botón o Enter
  addBtn.addEventListener('click', () => addTask(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask(input.value);
  });

  // Inicializar
  function init() {
    if (!list) return;
    load();
    render();
  }

  // Ejecutar al cargar el script
  init();

  // Exponer por si acaso para debugging (no requerido)
  window.__tasks = { addTask };
})();
