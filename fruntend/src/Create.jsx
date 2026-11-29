import axios from "axios";
import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'

const Create=()=>{

    const [values, setValues]=useState({
        sname:'',
        amgil:''
    })
    
     const Navigate = useNavigate()
     const hendlSabmitForm=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:8080/students', values)
        .then(resulte=>{
            console.log(resulte)
            Navigate('/')
        })
        .catch(err=>console.log(err))
    }


    return (
        <div className="d-flex justify-content-center vh-100 text-align-center bg-primary">
            <div className="my-4 w-50 text-content-center vh-100 ">

                <form onSubmit={hendlSabmitForm} className="form bg-white my-4 p-2">
                    <label htmlFor="">Name</label>
                    <input type="text" className="form-control" placeholder="Enter your Name"
                    onChange={(e)=>setValues({...values, sname: e.target.value})}/>
                    <label htmlFor="">Egmil</label>
                    <input type="email" className="form-control" placeholder="Enter Egmil"
                    onChange={(e)=>setValues({...values, amgil: e.target.value})}/>

                    <button className="btn btn-primary mt-3">Add Student</button>
                </form>

            </div>
        </div>
    )
}

export default Create;