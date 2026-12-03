const express = require('express')

const app = express()
const calculateWords = require('./train')

calculateWords('e', 'salomee')


//1
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
const http = require('http')

//session

//3 views
app.set("views", "pages")
app.set("view engine", "ejs")


//4 routing

app.get("/", function(req, res){
    res.render('index')
})

const server = http.createServer(app);
const port = 3000
server.listen(port, function(){
    console.log('server running on port', port)
})