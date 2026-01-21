// 1️⃣ Array to store tasks
let tasks = [];

// 2️⃣ Select DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 3️⃣ Function to render tasks
function renderTasks() {
  // Clear current list
  taskList.innerHTML = '';

  // Loop through tasks array
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;

    // Add completed class if task is done
    if (task.completed) {
      li.classList.add('completed');
    }

    // Toggle completion on click
    li.addEventListener('click', () => {
      task.completed = !task.completed;
      renderTasks();
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('deleteBtn');
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent li click
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// 4️⃣ Function to add task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText !== '') {
    tasks.push({ text: taskText, completed: false });
    taskInput.value = '';
    renderTasks();
  } else {
    alert('Please enter a task!');
  }
}

// 5️⃣ Event listener for Add button
addBtn.addEventListener('click', addTask);

// Optional: press Enter to add task
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});
