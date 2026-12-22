

// const fs = require("fs")//CommonJs tarika to load module in a file
const fsP = require("fs/promises");//only for promises
const path = require("path");
const { stringify } = require("querystring");

// console.log("1");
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

async function writeFile(data = "Hello dost mera name Ritesh hai") {
    try {
        await fsP.writeFile("hello.txt", data)
    } catch (error) {
        console.log(error.message);
    }
}

writeFile(`Hii kya hal 
chal hai dosto 
badiya`)

async function readFile() {
    try {
        const data = await fsP.readFile("hello.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// readFile() 
// console.log("2");

let student = {
    name: "Ritesh",
    age: 19,
    gender: "male",
};

async function writeJson() {
    try {
        await fsP.writeFile("students.json", JSON.stringify(student, null, 2))
    } catch (error) {
        console.log(error.message);
    }
}

// writeJson()

async function readJson() {
    try {
        const data = await fsP.readFile("students.json","utf-8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readJson()

async function appendJson() {
    try {
        // await fsP.appendFile("students.json", JSON.stringify(student, null, 2))
        await fsP.appendFile("hello.txt","\nHello ji")
    } catch (error) {
        console.log(error.message);
    }
}

appendJson()

async function deleteFile(path) {
    try {
        await fsP.unlink(path)
    } catch (error) {
        console.log(error.message);
    }
}
// deleteFile("students.json")

async function createFolder(params) {
    try {
        // await fsP.mkdir("media/photos/2026",{
        //     recursive:true
        // })
       await fsP.writeFile("media/photos/2026/img.png", "photo");
        
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder()

async function readFolder() {
    try {
        const data = await fsP.readdir("C:/Users/asus/OneDrive/Desktop/Web Dev/Backend/lecture 93 - Node.js Core Modules & Module System(CommonJS VS ES Modulesa)/media")
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

readFolder()