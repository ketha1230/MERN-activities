const head = require('http') ;
const fs = require( 'fs')

const server = head.createServer( ( req,  res) => {
 fs.readFile('index.html', (err, data) => {
     if (err){
        res.statusCode = 500;
        res.setHeader('Content-type' , 'text/plain');
        res.end('error loading the html file\n');
        return;   
     }
    res.statusCode = 200;
    res.setHeader('Content-type' , 'text/html');
    res.end(data); 
});

});
server.listen(5000,() => {
    console.log('server running on port 5000 ');
});