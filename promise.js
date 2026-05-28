const testPromise = new Promise((resolve, reject) => {
  const result = 5 + 7;
  if (result == 10) {
    resolve("Fulfilled");
  } else {
    reject("LOLO");
  }
});

testPromise
  .then((x) => {
    console.log(x);
  })
  .catch((x) => {
    console.log(x);
  });

//   Boiling water scanerio; getting meet out of refrigrator;
