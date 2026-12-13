// Task 4: catchError (Medium)
// Handle a rejected promise with try and catch.
//
// - loadData(shouldFail) returns a promise. With shouldFail true it is rejected.
// - In an async function: try to await loadData(shouldFail) and log the data.
// - In catch: log "Error: " and the message.
// - Change shouldFail to false and check the other result.
//
// Expected result:
// shouldFail is true: Error: Server error
// shouldFail is false: Data loaded

function loadData(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Server error"));
      } else {
        resolve("Data loaded");
      }
    }, 300);
  });
}

const shouldFail = true;

// your code

async function catchError(){
  const error = await loadData(shouldFail);
  console.log(error);
  
}

//arrow function
const catchErrors = async () =>{
 const error = await loadData(shouldFail);
  console.log(error);
}

catchError().then((m)=> console.log(m))
  .catch((e)=> console.log(e.message));