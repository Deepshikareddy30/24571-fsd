const fs=require('fs');
const message="Hello, this is a message from the server!";
//write file
fs.writeFileSync('message.txt', message,'utf-8');
console.log('Message written to message.txt');
//read file
const data=fs.readFileSync('message.txt','utf-8');
console.log('Message read from message.txt:\n', data);
// append file
fs.appendFileSync('message.txt', '\nThis is an appended message.', 'utf-8');
console.log('Appended message to message.txt');
// read file again
const updatedData=fs.readFileSync('message.txt','utf-8');
console.log('Updated message read from message.txt:\n', updatedData);

fs.renameSync('message.txt', 'new_message.txt');
console.log('Renamed message.txt to new_message.txt');

let sts = fs.statSync('new_message.txt');

console.log('file stats:', sts);

fs.unlinkSync('new_message.txt');
console.log('Deleted new_message.txt');