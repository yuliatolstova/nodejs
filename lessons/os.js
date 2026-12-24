const os = require("os");
const cluster = require("cluster");

// if (cluster.isMaster) {
//   for (let i = 0; i < os.cpus().length - 2; i++) {
//     cluster.fork();
//   }
//   cluster.on("exit", (worker, code, signal) => {
//     console.log(worker, "exit");
//     cluster.fork();
//   });
// } else {
//   console.log(process.pid, "worker");

//   setInterval(() => {
//     console.log(process.pid, "worker1");
//   }, 5000);
// }
