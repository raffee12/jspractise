// const testPromise = new Promise((resolve, reject) => {
//   const result = 5 + 7;
//   if (result == 10) {
//     resolve("Fulfilled");
//   } else {
//     reject("LOLO");
//   }
// });

// testPromise
//   .then((x) => {
//     console.log(x);
//   })
//   .catch((x) => {
//     console.log(x);
//   });
// Promise is an object; we use promise object to wrap asychronous code;
// Pending -> RESOLVED or REJECTED;

function walkTheDog() {
  // To write asynchronous code;we are writing setTimeout;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("You walk the dog");
    }, 1500);
  });
}

function cleanTheKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Clean my kitchen");
    }, 2500);
  });
}

function takeOutTrash() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Take the trashes out of the bin");
    }, 500);
  });
}
walkTheDog()
  .then((val) => {
    console.log(val);
    return cleanTheKitchen();
  })
  .then((val) => {
    console.log(val);
    return takeOutTrash();
  })
  .then((val) => {
    console.log(val);
    console.log("U finished everything");
  });

//   Boiling water scanerio; getting meet out of refrigrator;
