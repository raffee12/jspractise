// Math built in object; collection of properties and methods;

// Floor ; Ceil; Round; sqrt; abs; random(0,1); Trunc;POW{**}
//1-10 ; min + max;

let random = document.getElementById("random");
// Integers from 1 to 10;
//
// random.textContent = Math.round(Math.random() * 10 + 1);
// random.textContent = Math.pow(2, 3);
// random.textContent = 2 ** 4;
// const max = 200;
// const min = 150;
// random.textContent =
//  Math.floor(Math.random() * (max - min)) + min;

//51+ 150;
//1-49+150;

const min = 1;
const max = 6;

document.getElementById("btn").onclick = function () {
  document.getElementById("fun").textContent =
    Math.floor(Math.random() * max) + min;
};
