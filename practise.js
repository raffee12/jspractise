// Revision;

// variables,
//type conversion
//map; //user input

let x;
x = 10;

// console.log(x); //error

// let age = window.prompt("What is your age");
// age = Number(age);
// age += 1;
// console.log(age);

// document.getElementById("btn").onclick = function () {
//   document.getElementById("text").textContent =
//     document.getElementById("box").value;
// };
// document.getElementById("btn").addEventListener("click", function () {
//   document.getElementById("text").textContent =
//     document.getElementById("box").value;
// });
//javascript converts an empty string to zero
// let x = "abc";
// let y = "abc";
// let z = "abc";
// // declare assign undefined
// x = Number(x); //nan number;
// y = String(y); // "abc" // string
// z = Boolean(z); // true; boolen
// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

const songs = [
  { singer: "taylor Swift" },
  { album: "2020" },
  { initials: [{ abc: "hello" }, { def: "nice" }, { hig: "ok" }] },
  { age: "2020" },
];

document.getElementById("text").textContent = songs.map((song) =>
  song.initials?.map((initial) => Object.values(initial)[0]).join(" "),
);
