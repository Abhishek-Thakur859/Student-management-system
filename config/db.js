const mysql = require("mysql2");
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Htc3135eye",
    database:"student_db"
});
db.connect (err =>{
    if (err) throw err;
    console.log("database connected successfully");
});
module.exports = db;