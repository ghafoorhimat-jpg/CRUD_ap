import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Read =()=>{

    const {sid}=useParams();

    const [students, setStudents]= useState([]);
    console.log(students);
    useEffect(()=>{
        axios.get('http://localhost:8080/Read/'+sid)
        .then(resulte =>{
            console.log(resulte)
            setStudents(resulte.data[0]);
        })
        .catch(err=>console.log(err))
    },[]);

    return(
        <div className=" m-5 justify-content-center d-flex bg-primary text-align-center vh-100">
        <div className=" m-5 justify-content-center bg-white w-50 rouneded p-5 text-align-center">
                <h1>Students Ditals </h1>
                <h3>{students.sid}</h3>
                <h3>{students.sname}</h3>
                <h3>{students.amgil}</h3>
                <Link to='/' className="btn btn-primary mt-3">Back</Link>
                <Link to={`/Edit/${students.sid}`} className='btn mt-3 ms-4 btn-info'>Edit</Link>
            </div>
        </div>
    )
}

export default Read;