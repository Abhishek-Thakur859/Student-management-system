const express = require("express");
const router = express.Router();
const studentService = require('../services/studentservice');
router.get('/',(req,res) =>{
    studentService.getAllStudents((err,results)=>{
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});
router.get('/:id',(req,res)=>{
    studentService.getAllStudents(req.params.id,(err,results)=>{
        if (err) return res.status(500).send(err);
        res.json(results[0]);
    });
});
router.post('/',(req,res)=>{
    studentService.addStudent(req.body,(err,results)=>{
        if (err) return res.status(500).send(err);
        res.json({massege:'student added successfully', id: results.insertId});
    });
});
router.put('/:id',(req,res)=>{
    studentService.updateStudent(req.params.id,req.body,(err)=>{
        if (err) return res.status(500).send(err);
        res.json({massege:'student info. updated'});
     });
});
router.delete('/:id', (req,res)=>{
    studentService.deleteStudent(req.params.id,(err)=>{
        if (err) return res.status(500).send(err);
        res.json({massege:'student deleted successfully'})
    })
})
module.exports = router;