const express = require('express')

const app = express()

//1
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
const http = require('http')

//session

//3 views
app.set("views", "views")
app.set("view engine", "ejs")


//4 routing

app.get("/", function(req, res){
    res.end('hello world')
})

const server = http.createServer(app);
const port = 3000
server.listen(port, function(){
    console.log('server running on port', port)
})