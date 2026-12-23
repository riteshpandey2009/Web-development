
// const fs = require("fs")//CommonJs tarika to load module in a file
const fsP = require("fs/promises");//only for promises
const path = require("node:path");
const os = require("node:os")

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
        const data = await fsP.readFile("students.json", "utf-8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readJson()

async function appendJson() {
    try {
        // await fsP.appendFile("students.json", JSON.stringify(student, null, 2))
        await fsP.appendFile("hello.txt", "\nHello ji")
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
        const data = await fsP.readdir(__dirname)
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFolder()

async function readUsers() {
    try {
        const data = await fsP.readFile(path.join("data","users.json"),"utf-8")
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readUsers()

// console.log(path.join("data","users.json"));
// console.log(path.resolve("data","users.json"));

// console.log(path.basename("media/photos/2026/img.png"));

// console.log(path.extname("media/photos/2026/img.png"));

// console.log(path.isAbsolute(__dirname));
// console.log(path.parse("media/photos/2026/img.png"));

// console.log(__dirname);
// console.log(__filename);

// console.log(os.arch());
// console.log(os.availableParallelism());
// console.log(os.cpus().length);
// console.log(os.machine());
// console.log(os.uptime());
// console.log(os.platform());
// console.log(os.totalmem());
// console.log(os.freemem());
// console.log(os.release());