// console.log(process);

// console.log(process.version); //node js version

// console.log(process.pid); // process id

// console.log(process.platform); // process platfrom

// console.log(process.uptime()); // second since process is up

// setTimeout(()=>{
// console.log(process.uptime()); // second since process is up

// },2000)

// console.log(process.argv);

// let nam = process.argv[2];
// console.log(`Hii,${nam}`);

let num1 = Number(process.argv[2]);
let operator = process.argv[3];
let num2 = Number(process.argv[4]);

if(operator === "+"){
    console.log(num1+num2);
}else if(operator === "-"){
    console.log(num1-num2);
}else if(operator === "*"){
    console.log(num1*num2);
}else if(operator === "/"){
    console.log(num1/num2);
}else if(operator === "%"){
    console.log(num1%num2);
}
