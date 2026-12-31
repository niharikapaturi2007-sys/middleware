const express = require('express');
const app = express();
app.use((req, res, next) => {
    console.log("middleware hit");
    next();//next is used to move to the next middleware
});
app.get('/', (req, res) => {
    res.send('Hello World');
});
app.get("/h", (req, res) => {
    res.send('Hello H');
 })
 app.get("/h2", (req, res) => {
res.send('Hello H2');
 })
 app.listen(5000)
 //added
 