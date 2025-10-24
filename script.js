
// Waiting for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Selection of the DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');


    // Creating the addTask Function
    function addTask(){

        // retrive and trim the value
        const taskText = taskInput.value.trim();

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

        // appending the button to list the items, then append the items to a list
        li.appendChild(removeButton);
        taskList.appendChild(li);

        // Clear the task input field
        taskInput.value = "";
    };

    // Attach Event Listeners
    addButton.addEventListener('click', addTask);

    // Event Listener by pressing the enter key
    taskInput.addEventListener('keypress', function (event){
        if(event.key === 'Enter'){
            addTask();
        }
    });

    addTask();

});

