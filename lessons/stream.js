const fs = require("fs");
const path = require("path");

// const stream = fs.createReadStream(path.resolve(__dirname, "test.txt"));

// stream.on("data", (chunk) => {
//   console.log(chunk);
// });

// stream.on("open", () => {
//   console.log("start");
// });

// stream.on("end", () => {
//   console.log("end");
// });

// const writableStream = fs.createWriteStream(
//   path.resolve(__dirname, "test2.txt"),
// );

// for (let i = 0; i < 20; i++) {
//   writableStream.write(i + "\n");
// }
// writableStream.end();

// const http = require("http");
// http.createServer((req, res) => {
//   const stream = fs.createReadStream(path.resolve(__dirname, "test.txt"));
//   stream.pipe(res);
// });
