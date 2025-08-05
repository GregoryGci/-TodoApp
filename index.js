const input = document.querySelector("#todoInput");
const button = document.querySelector("#AddButton");
const Container = document.querySelector("#todoContainer");

function addTodo() {
  const text = input.value.trim();

  if (text === "") {
    alert("Veuillez entrer une tâche.");
    return;
  }

  const todoElement = document.createElement("div");
  todoElement.className = "todo-item";
  todoElement.textContent = text;

  todoElement.addEventListener("click", function () {
    toggleTodo(todoElement);
  });
  Container.prepend(todoElement);
  const removeButton = document.createElement("button");
  removeButton.textContent = "Supprimer";
  removeButton.className = "remove-button";

  removeButton.addEventListener("click", function (event) {
    event.stopPropagation();
    todoElement.remove();
  });
  todoElement.appendChild(removeButton);
  input.value = "";
  input.focus();
}

function toggleTodo(todoElement) {
  todoElement.classList.toggle("completed");
}
button.addEventListener("click", addTodo);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});
