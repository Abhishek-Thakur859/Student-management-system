
const db = require('../config/db');
const studentservice = {
    getAllStudents : (callback)=>{
        db.query("select * from students",callback);
    },
    getStudentById : (id,callback)=>{
        db.query("select * from students where id=?", [id],callback );
    },
    addStudent : (student, callback)=>{
        const {name,email,course}=student;
        db.query("insert into students (name,email,course) values (?,?,?)", [ name , email , course ], callback);
    },
    updateStudent : (id, student, callback) => {
    const  {name,email,course}=student;
    db.query("update students set name=?,email=?,course=?,where id=?"[ name , email, course, id  ],callback);
    },
    deleteStudent : ( id , callback) =>{
        db.query("delete from students where id=?",[id],callback);
    }


};
module.exports = studentservice;
