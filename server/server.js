const express = require('express');
const cors = require('cors');
const mysql= require('mysql')
const nodemon = require('nodemon');


const app=express();
app.use(cors());
app.use(express.json())

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "nodecrud"
})

app.get("/", (req,res)=>{
   const sql= "SELECT * FROM students";

    db.query(sql, (err, result)=>{
        if(err) return res.json({message:"Error insade server"})
            return res.json(result);
    })
})

app.post('/students', (req, res)=>{
    const sql = "INSERT INTO students (sname,amgil) VALUES (?,?)";
    const VALUES= [
        req.body.sname,
        req.body.amgil
    ];
    db.query(sql,VALUES, (err, result)=>{
        if(err) return res.json(err);
            return res.json(result);
    })
})

app.get('/Read/:sid', (req, res)=>{
    const sql ="select * from students WHERE sid= ?";
    const sid= req.params.sid;
    db.query(sql,[sid], (err, result)=>{
        if(err) return res.json({message:"error insade server"});
            return res.json(result)
    })
})

app.get('/Read/:sid', (req, res)=>{
    const sql ="select * from students WHERE sid= ?";
    const sid= req.params.sid;
    db.query(sql,[sid], (err, result)=>{
        if(err) return res.json({message:"error insade server"});
            return res.json(result)
    })
})

app.put('/Edit/:sid', (req, res)=>{
    const sql= 'UPDATE students SET `sname`=? , `amgil`=? WHere sid=?';
    const sid=req.params.sid;
    db.query(sql,[req.body.sname, req.body.amgil, sid], (err, result)=>{
        if(err) return res.json({message:err.message});
return res.json(result);
})
})

app.delete('/Delete/:sid', (req , res)=>{
    const sql= 'DELETE FROM students WHERE sid=?';
    const sid=req.params.sid;
    db.query(sql, [sid], (err, resulte)=>{
        if(err) return res.json({message:err.message});
        return res.json(resulte)
    })
})




app.listen(8080,()=>{console.log("server runing this port: 8080")})