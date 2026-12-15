const path = require('path')

console.log(path.join('first', 'second'));
console.log(path.join(__dirname, 'first', 'second'));
console.log(path.resolve('first', 'second'));
console.log(path.resolve(__dirname, '/first', 'second'));
const fullpath = path.resolve(__dirname, 'first', 'second.js')
console.log('Парсинг пути', path.parse(fullpath));

//-----------

const siteUrl = 'http://localhost:3000/users?id=123' 

const url = new URL(siteUrl)

console.log(url);
