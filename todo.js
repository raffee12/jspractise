const inputBox = document.getElementById("inputBox");
const submitBtn = document.getElementById("submitBtn");
const lists = document.getElementById("lists");
function addTodo(e) {
  const li = document.createElement("li");

  const buttun1 = document.createElement("button");
  const buttun2 = document.createElement("button");
  const p = document.createElement("p");
  p.textContent = inputBox.value;
  buttun1.innerHTML = "remove";
  buttun2.innerHTML = "edit";
  li.appendChild(p);
  li.appendChild(buttun1);
  li.appendChild(buttun2);
  lists.appendChild(li);
  inputBox.value = "";
}
// function undateTodo(e) {
//   if (e.target.innerHTML == "remove") {
//     lists.removeChild(e.target.parentElement);
//   }
//   // if (e.target.innerHTML == "edit") {
//   // }
// }
submitBtn.addEventListener("click", addTodo);
lists.addEventListener("click", undateTodo);
