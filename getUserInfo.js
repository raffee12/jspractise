document.getElementById("btn").addEventListener("click", function () {
  document.getElementById("text").textContent =
    document.getElementById("box").value;
});

const students = [
  {
    name: "Rahim",
    age: 16,
    grade: "A",
  },
  {
    name: "Karim",
    age: 17,
    grade: "B",
  },
  {
    name: "Nadia",
    age: 15,
    grade: "A+",
  },
];
let y = document.getElementById("text");

y.textContent = students.map((student) => student.name).join(" ");

let age = window.prompt("How Old r u ?");
age = Number(age);
age += 1;
y.textContent = age;
