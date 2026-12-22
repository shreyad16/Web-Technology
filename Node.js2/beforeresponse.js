const http=require('http');

const server=http.createServer((req,res)=>{

    if(req.url=='/')
    {
        res.end("Welcome to Home page");
    }
    else if(req.url=='/about')
    {
        res.end("Welcome to About page");
    }
    else if(req.url=='/contact')
    {
        res.end("Welcome to Contact page");
    }
});

server.listen(5000,()=>{
    console.log("Server is running on port 5000");
});