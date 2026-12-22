const fs=require('fs');
fs.writeFileSync('message.txt','Hello content!');

const data=fs.readFileSync('message.txt' , 'utf8');
console.log(data);