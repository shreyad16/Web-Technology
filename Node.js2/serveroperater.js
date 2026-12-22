var url=require('url');
var http =require('http');
var dt=require('./mymodule');
http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    var q = url.parse(req.url, true).query;
    var a = q.a;
    var b = q.b;
    a = parseInt(a);
    b = parseInt(b);
    
    res.write("The Addition=" + dt.add(a, b)+'<br>');
    
    res.write("The Subtraction=" + dt.sub(a, b)+'<br>');
    
    res.write("The Multiplication=" + dt.mul(a, b)+'<br>');
    
    res.write("The Division=" + dt.div(a, b));
    res.end();
}).listen(8081);