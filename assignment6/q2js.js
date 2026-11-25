console.log("Start");

setTimeout(() => {
    console.log("setTimeout callback - Macrotask");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback - Microtask");
});

console.log("Synchronous log");

// Finally
console.log("End");