
// Waiting for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Selection of the DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Function to load tasks from the local storage
    function loadTasks(){

        // Help with retrieving the storage tasks: Empty the array if nothing is stored
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');

        // For every stored task, creation of a DOM without saving again
         storedTasks.forEach(taskText => {
            addTask(taskText, false)
        }); 

    } 

    // Function that is used to save different tasks to the Local Storage
    function saveTasksToLocalStorage(taskArray){
        localStorage.setItem('tasks', JSON.stringify(tasksArray));
    }

    // Creating the addTask Function
    function addTask(taskText, save = true){

        // When there is no provision of a task
        // retrive and trim the value

        if(typeof taskText === 'undefined'){
            taskText = taskInput.value.trim();
        }

        // check if taskText is not empty
        if(taskText === ""){
            alert("Please enter a task");
            return;
        }

                // Task Creation and Removal
        const li = document.createElement('li');
        li.textContent = taskText;

        // Button for removing the Task
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add ('remove-btn');

        // Assigning an on-click event to the remove button
        removeButton.onclick = function () {
            taskList.removeChild(li);
        };

        // Updating the Local Storage
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const index = storedTasks.indexOf(taskText);
        if (index > -1) {
                storedTasks.splice(index, 1);
                saveTasksToLocalStorage(storedTasks);
            };

        // appending the button to list the items, then append the items to a list
        li.appendChild(removeButton);
        taskList.appendChild(li);

        // Clear the task input field
        if(save){
             taskInput.value = "";
        }
       

        // If Requested, saving to the local storage
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks.push(taskText);
            saveTasksToLocalStorage(storedTasks);
        }

    }

    // Attach Event Listeners
    addButton.addEventListener('click', function(){
        addTask();
    });

    // Event Listener by pressing the enter key
    taskInput.addEventListener('keypress', function (event){
        if(event.key === 'Enter'){
            addTask();
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
   
});

});

