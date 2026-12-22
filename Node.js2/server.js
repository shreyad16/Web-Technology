var http=require('http');
http.createServer(function(req,res)
{
    
    console.log("connecting");
    res.writeHead(200,{'Content-Type':'text/html'});

    res.write("<body bgcolor='lavender'>");
    res.write("Hello World!");
    res.write("</body>");
    res.end("<h1>Welcome to Node.js</h1>");

}).listen(8080);