let decrease = document.getElementById("btn1");
let reset = document.getElementById("btn2");
let increase = document.getElementById("btn3");
let zero = document.getElementById("labelContent");

let count = 0;

decrease.onclick = function () {
  count--;

  zero.textContent = count;
};
reset.onclick = function () {
  count = 0;
  zero.textContent = count;
};
increase.onclick = function () {
  count++;

  zero.textContent = count;
};
