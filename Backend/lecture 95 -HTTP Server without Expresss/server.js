import http from "node:http";

const shoes = [
  { title: "woodland", price: 123493 },
  { title: "bata", price: 4565 },
  { title: "Nike", price: 8000 },
  { title: "One8", price: 9245 },
  { title: "filte", price: 345 },
];

const phones = [
  { title: "iPhone 500 pro max", price: 432423 },
  { title: "Samsung 64 ultra glaxay", price: 84392 },
  { title: "Vivo K23 ultra", price: 35000 },
  { title: "Oppo A56x pro", price: 34233 },
  { title: "Poco 2324x", price: 2334 },
];
// return a new instance of server.
const server = http.createServer((req, res) => {
  // console.log("HTTP Method",req.method);
  // console.log("Headers",req.headers);
  // console.log("url",req.url);

  let url = req.url;

  if (url === "/") {
    res.end("<h1>Welcome to e-commerce website</h1>");
  } else if (url === "/shoes") {
    res.setHeader("Content-type", "application/json");
    res.end(JSON.stringify(shoes));
  } else if (url === "/phones") {
    res.setHeader("Content-type", "application/json");
    res.end(JSON.stringify(phones));
  } else {
    res.end("not found");
  }

  res.statusCode = "201";
  // res.end("helllo this is reesponse")
  // res.end("<h1>This return Html</h1> <mark>This is the mark tag</mark>")
  // res.setHeader("Content-type","text/plain")
  //   res.setHeader("Content-type", "application/json");

  //   res.end(JSON.stringify({ name: "ritesh", age: 24 }));
  console.log("request has arrived");
});

server.listen(3000, () => {
  console.log("Server started on port", 3000);
});
