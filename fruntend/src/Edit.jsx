import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";


const Edit=()=>{

        const {sid}=useParams();
        const Navigate= useNavigate();
      
    useEffect(()=>{
        axios.get('http://localhost:8080/read/'+sid)
        .then(resulte =>{
            setValues({...values, sname: resulte.data[0].sname, amgil: resulte.data[0].amgil});
        })
        .catch(err=>console.log(err))
    },[]);
        
        const [values, setValues]=useState({
              sname:'',
              amgil:''
          })

          const hendledit=(e)=>{
            e.preventDefault()
            axios.put('http://localhost:8080/Edit/'+sid, values)
            .then(result=>{
                console.log(result);
                Navigate('/')
            })
            .catch(err=>console.log(err))
          }


return(
     <div className="d-flex justify-content-center vh-100 text-align-center bg-primary">
            <div className="my-4 w-50 text-content-center vh-100 ">
                
                <form onSubmit={hendledit} className="form bg-white my-4 p-2">
                    <h2>edit student</h2>
                    <label htmlFor="">Name</label>
                    <input type="text" className="form-control" placeholder="Enter your Name" value={values.sname}
                    onChange={(e)=>setValues({...values, sname: e.target.value})}/>
                    <label htmlFor="">Egmil</label>
                    <input type="email" className="form-control" placeholder="Enter Egmil" value={values.amgil}
                    onChange={(e)=>setValues({...values, amgil: e.target.value})}/>

                    <button className="btn btn-primary mt-3">Edit Student</button>
                </form>

            </div>
        </div>
)
}


export default Edit;