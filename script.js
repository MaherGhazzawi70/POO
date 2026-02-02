const form = document.getElementById('todo-form');
const taske = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

form.addEventListener("submit",(e) => {
    e.preventDefault();
    const task = taske.value;  
    const list = document.createElement('li');
    list.className = 'taskList';
    list.textContent = task;
    todoList.appendChild(list); 
    taske.value = '';   
});
todoList.addEventListener("click",(e) => {
    removeEventListener("click", e.target);
    e.target.remove();
});

