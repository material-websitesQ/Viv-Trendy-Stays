const express = require('express')
const app = express();
app.use(express.json());
app.use(express.static(__dirname))
const path = require('path')
app.get("/", (req,res) => {
res.sendFile(path.join(__dirname, "index.html"))
})
app.listen('5670', '0.0.0.0', () => {
    console.log('app started on server http://localhost:5670')
})