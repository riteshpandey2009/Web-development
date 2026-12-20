

// const fs = require("fs")//CommonJs tarika to load module in a file
const fs = require("fs/promises")//only for promises

console.log("1");
//Synchronus way
// fs.writeFileSync("hello.txt","Hello I am Ritesh.")
// console.log("data write hogya");

//callback-based asynchronus
// fs.writeFile("hello.txt", "This is callback-based asynchronus", (err) => {
//     if (err) {
//         console.log("error aa gya hai");
//     }
//     console.log("Data write ho gya");
// })


// promise based asynchronus

async function writeFile(data) {
    try {
        const data = await fs.writeFile("hello.txt", "This is callback-based asynchronus")
        console.log("data write hogya");
    } catch (error) {
        console.log("error aa gya hai");
    }
}

writeFile()

console.log("2");
