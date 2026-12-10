const http = require('http');
console.log("Hello, World!");
const server = http.createServer((req, res) => {
    res.end('Welcome to FSD-24WH1A0571');
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});