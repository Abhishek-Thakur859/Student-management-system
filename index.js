
const express = require("express");
const bodyParser = require("body-parser");
const studentRoutes = require('./routes/studentRoutes');
const app = express();
app.use(bodyParser.json());
app.use('/students',studentRoutes)
const port = 3000;
app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}` );
});

