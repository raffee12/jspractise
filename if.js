// const inputBox = document.getElementById("inputBox");
// const submitBtn = document.getElementById("submitBtn");
// const status = document.getElementById("status");
// let age;

// function ageCriteria() {
//   age = Number(inputBox.value);

//   if (age >= 100) {
//     status.innerHTML = `Sorry you are too old you should be in graveyard`;
//   } else if (age == 0) {
//     status.innerHTML = `Sorry you are an infant go get some ages`;
//   } else if (age <= 18) {
//     status.innerHTML = `age restricted`;
//   } else {
//     status.innerHTML = `welcome to my website`;
//   }
// }

// submitBtn.addEventListener("click", ageCriteria);

// const checkedBox = document.getElementById("checkedBox");
// const visa = document.getElementById("visa");
// const master = document.getElementById("master");
// const paypal = document.getElementById("paypal");
// const result = document.getElementById("result");
// const payment = document.getElementById("payment");

// const submit = document.getElementById("submit");
// function mySubmit() {
//   if (!checkedBox.checked) {
//     result.textContent = "You are not a subscriber";
//     return;
//   }
//   result.textContent = "You are  a subscriber";
//   if (visa.checked) {
//     payment.textContent = `u paid with visa card`;
//   } else if (master.checked) {
//     payment.textContent = `U paid with master card`;
//   } else if (paypal.checked) {
//     payment.textContent = `U paid with paypal`;
//   } else {
//     result.textContent = "you are subscribed but payment is not done";
//   }
// }
// submit.addEventListener("click", mySubmit);
const age = document.getElementById("age");
const inputBox = document.getElementById("inputBox");
const submitBtn = document.getElementById("submitBtn");
const text = document.getElementById("status");
// 1. Even or Odd

submitBtn.addEventListener("click", function () {
  let user = inputBox.value;

  switch (user) {
    case "member":
      text.innerText = "The user is the member";
      break;
    case "admin":
      text.innerText = "The user is the admin";
      break;
    case "premium":
      text.innerText = "The user is the premium";
      break;
    default:
      text.innerText = "u r nothing to us";
  }
});
// Output: "Even" or "Odd"
