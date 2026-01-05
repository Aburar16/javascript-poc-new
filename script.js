document.addEventListener("DOMContentLoaded",()=>{ // Ensure the DOM is fully loaded
    const todoInput = document.getElementById("todoInput") // Input field for storing new to-do items
    const addTodoButton = document.getElementById("addTodo") // Button to add new to-do items
    const todoList = document.getElementById("todoList") // Container for the list of to-do items

    const todos = JSON.parse(localStorage.getItem("todos")) || []; // Retrieve existing to-dos from localStorage or initialize an empty array

    function saveTodos(){
        localStorage.setItem("todos",JSON.stringify(todos)); // Save the current to-dos array to localStorage, whenever the function is called the latest state of the todos array is stored
    }

    function renderTodos(){
        todoList.innerHTML = ""; // to avoid the duplication of items, we clear the existing list before rendering

        todos.forEach((todo,index)=>{ // it will iterate the todos array and for each to-do item, it will create a new list item element and it will be identified by its index in the array
            const li = document.createElement("li") // Create a new list item element for each to-do
            li.className = "flex items-center justify-between bg-gray-100 p-3 rounded-md shadow-sm" // flex is used to align the content horizontally, items-center vertically centers the items within the flex container, justify-between spaces out the items so that they are at opposite ends of the container, bg-gray-100 gives a light gray background color to the list item, p-3 adds padding around the content inside the list item, rounded-md applies medium rounded corners to the list item, shadow-sm adds a small shadow effect to give a slight depth to the list item
            li.innerHTML = `
                <div class="flex items-center space-x-2"> 
                <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-500 rounded" ${todo.completed ? "checked" : ""} 
                <span class="todo-text ${todo.completed ? "line-through text-gray-500" : "text-black"}">${todo.text}</span>
                </div>
                <div class="space-x-2">
                    <button class="edit-btn text-blue-700">Edit</button>
                    <button class="delete-btn text-red-700">Delete</button>
                </div>`

                //flex is used to align the checkbox and text horizontally, items-center vertically centers the items within the flex container, space-x-2 adds horizontal spacing between the checkbox and the text
                // Checkbox to mark the to-do as completed, h-5 and w-5 set the height and width of the checkbox to 1.25rem (20px), text-blue-500 gives the checkbox a blue color when checked, rounded applies rounded corners to the checkbox
                 // The span displays the to-do text, and if the to-do is marked as completed, it applies a line-through style and changes the text color to gray; otherwise, it keeps the text black

                 const checkbox = li.querySelector(".edit-btn") // .edit-btn is selected from the list item

                 checkbox.addEventListener("change",()=>{ // An event listener is added to the checkbox to handle changes in its state (checked or unchecked)
                    todo.completed = checkbox.checked;    // When the checkbox state changes, it updates the completed property of the corresponding to-do item in the todos array based on whether the checkbox is checked or not
                    saveTodos();       // After updating the completed status, it calls the saveTodos function to persist the changes to localStorage
                    renderTodos();  // Finally, it calls the renderTodos function to refresh the displayed list of to-dos, reflecting the updated completed status
                 })

                 const editBtn = li.querySelector(".edit-btn") // it will select the edit button from the list item

                 editBtn.addEventListener("click",() =>{
                    const newText = prompt("Edit your to-do item:",todo.text) // it will prompt the user to enter the new text for the to-do item, pre-filling the prompt with the current text of the to-do item
                    if(newText !== null){
                        todo.text = newText.trim(); // it will update the text property of the corresponding to-do item in the todos array with the new text entered by the user, trimming any leading or trailing whitespace
                        saveTodos(); // it will call the saveTodos function to persist the changes to localStorage
                        renderTodos(); // it will call the renderTodos function to refresh the displayed list of to-dos, reflecting the updated text
                    }
                 })

                 const deleteBtn = li.querySelector(".delete-btn") // it will select the delete button from the list item

                 deleteBtn.addEventListener("click",() =>{
                    todos.splice(index,1); // it will remove the corresponding to-do item from the todos array using the splice method, which takes the index of the item to be removed and the number of items to remove (in this case, 1)
                    saveTodos(); // it will call the saveTodos function to persist the changes to localStorage
                    renderTodos(); // it will call the renderTodos function to refresh the displayed list of to-dos, reflecting the removal of the item
                 })

            todoList.appendChild(li) // Append the created list item to the to-do list container
                 
        });
    }
    addTodoButton.addEventListener("click", () =>{
        const text = todoInput.value.trim(); // Get the trimmed value from the input field
        if(text){
            todos.push({text,completed:false})  // Add the new to-do item to the todos array with completed set to false
            todoInput.value = "" // Clear the input field
            saveTodos(); // Save the updated todos array to localStorage
            renderTodos(); // Re-render the to-do list to include the new item
        }
    });
    todoInput.addEventListener("keypress",(e) =>{
        if(e.key === "Enter") {// Check if the pressed key is "Enter"
        addTodoButton.click(); // Trigger a click event on the add button
        }
    })
    renderTodos(); // Initial rendering of the to-do list when the page loads
})