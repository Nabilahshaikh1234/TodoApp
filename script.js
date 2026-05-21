const taskInput = document.getElementById("taskInput")

const addBtn = document.getElementById("addBtn")

const taskList = document.getElementById("taskList")


// Add Task

addBtn.addEventListener("click", function() {

  const taskText = taskInput.value.trim()

  if(taskText === "") {

    alert("Please enter task")

    return
  }

  // Create li

  const li = document.createElement("li")

  li.innerHTML = `
  
    <span>${taskText}</span>

    <button class="delete-btn">Delete</button>

  `

  // Mark complete

  li.addEventListener("click", function() {

    li.classList.toggle("completed")

  })

  // Delete task

  li.querySelector(".delete-btn")
    .addEventListener("click", function(event){

      event.stopPropagation()

      li.remove()

  })

  // Add to list

  taskList.appendChild(li)

  // Clear input

  taskInput.value = ""

})