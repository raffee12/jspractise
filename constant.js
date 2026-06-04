// let pi = 3.14;

// let radius;
// let circumference;
// radius = window.prompt("Write the value of radii");
// radius = Number(radius);
// circumference = 2 * pi * radius;
// document.getElementById("text").textContent = circumference;
// pi = 4.567;
// circumference = 2 * pi * radius;
// document.getElementById("text1").textContent = circumference;

document.getElementById("btn").addEventListener("click", function () {
  let radius;
  radius = document.getElementById("box").value;
  const PI = 3.14;
  let conference = 2 * PI * radius;
  conference = Number(conference);
  document.getElementById("h3").textContent = conference;
});
