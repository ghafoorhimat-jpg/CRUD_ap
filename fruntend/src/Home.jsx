 import axios from 'axios';
import React, {useEffect ,useState} from 'react';
import { Link } from 'react-router-dom';
import './Home.css'

function Home(){

    const [data, seData]=useState([]);

    useEffect(()=>{
    axios.get('http://localhost:8080/')
    .then(resulte=>seData(resulte.data))
    .catch(err=>console.log(err))
},[]);


const hendlDelete=(sid)=>{
axios.delete('http://localhost:8080/Delete/'+sid)
.then(result=>{
    location.reload();
})
.catch(err=>console.log(err))
}


return(
    <div className='container-flud d-flex vh-100  align-items-center justify-content-center bg-primary'>
        <div className='row w-50  rounded p-3 bg-white mt-5'>
            <h2 className='mb-3 '>Students list</h2>
            <div className='d-flex justify-content-end  mb-2'>
                <Link to='/create' className='btn btn-success'>Create +</Link>
            </div>
            <table className='table'>
                <thead >
                    <tr>
                        <th className='color'>sid</th>
                        <th className='color'>sname</th>
                        <th className='color'>amgil</th>
                        <th className='color'>Achion</th>
                    </tr>
                </thead>
                 <tbody>
                {data.map((student) => (
                    <tr key={student.sid}>
                    <td>{student.sid}</td>
                    <td>{student.sname}</td>
                    <td>{student.amgil}</td>
                    <td>
                        <Link to={`/Read/${student.sid}`} className='btn btn-primary me-2'>Read</Link>
                        <Link to={`/Edit/${student.sid}`} className='btn  me-2 btn-info'>Edit</Link>
                        <button onClick={()=>hendlDelete(student.sid)} className='btn btn-danger'>Delete</button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    </div>
)
}
export default Home;