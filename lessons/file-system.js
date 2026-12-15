const fs = require("fs");
const path = require("path");

// fs.mkdir(path.resolve(__dirname, 'dir'), ((err)=>{
//     if(err) {
//         console.log(err);
//         return
//     }

//     console.log('Папка создана');
// }))

// fs.rmdir(path.resolve(__dirname, 'dir'), ((err)=>{
//     if(err) {
//         throw err;
//         return
//     }

//     console.log('Папка удалена');
// }))

// fs.writeFile(path.resolve(__dirname, 'test.txt'), '1 2 32r gerg', ((err)=>{
//     if(err) {
//         throw err;
//         return
//     }

//     console.log('Файл записан');

//     fs.appendFile(path.resolve(__dirname, 'test.txt'), 'added', ((err)=>{
//         if(err) {
//             throw err;
//             return
//         }

//         fs.appendFile(path.resolve(__dirname, 'test.txt'), 'added', ((err)=>{
//             if(err) {
//                 throw err;
//                 return
//             }

//             console.log('Файл изменен');
//         }))

//         console.log('Файл изменен');
//     }))

// }))

const writeFileAsync = async (path, data) => {
  return new Promise((resolve, reject) =>
    fs.writeFile(path, data, (err) => {
      if (err) {
        return reject(err);
      }
      resolve();
    }),
  );
};

const appendFileAsync = async (path, data) => {
  return new Promise((resolve, reject) =>
    fs.appendFile(path, data, (err) => {
      if (err) {
        return reject(err);
      }
      resolve();
    }),
  );
};

const readFileAsync = async (path) => {
  return new Promise((resolve, reject) =>
    fs.readFile(path, { encoding: "utf-8" }, (err, data) => {
      if (err) {
        return reject(err);
      }
      resolve(data);
    }),
  );
};

const removeFileAsync = async (path) => {
  return new Promise((resolve, reject) =>
    fs.rm(path, (err) => {
      if (err) {
        return reject(err);
      }
      resolve();
    }),
  );
};

// writeFileAsync(path.resolve(__dirname, "test.txt"), "write")
//   .then(() => appendFileAsync(path.resolve(__dirname, "test.txt"), "append"))
//   .then(() => appendFileAsync(path.resolve(__dirname, "test.txt"), "11"))
//   .then(() => appendFileAsync(path.resolve(__dirname, "test.txt"), "22"))
//   .then(() => readFileAsync(path.resolve(__dirname, "test.txt")))
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

// removeFileAsync(path.resolve(__dirname, "test.txt"))
//   .then(() => console.log("file removed"))
//   .catch((err) => console.log(err));

const text = process.env.TEXT || "";

writeFileAsync(path.resolve(__dirname, "text.txt"), text)
  .then(() => readFileAsync(path.resolve(__dirname, "text.txt")))
  .then((data) => data.split(" ").length)
  .then((count) =>
    writeFileAsync(
      path.resolve(__dirname, "count.txt"),
      `Количество слов ${count}`,
    ),
  )
  .then(() => removeFileAsync(path.resolve(__dirname, "text.txt")));
