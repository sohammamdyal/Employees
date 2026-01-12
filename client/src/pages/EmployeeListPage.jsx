import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const EmployeeListPage = () => {
const [list, setList] = useState([]);
const navigate = useNavigate();

useEffect(() => {
    if(!localStorage.token) navigate("/login");

    fetch("http://localhost:5000/api/employees", {
        headers:{ Authorization : `Bearer ${localStorage.token}`}
    }).then(res => res.json())
    .then(setList);
}, []);
  return (
    <div>

        <h2>employee</h2>
        <button onClick={() => navigate("/employee/add")}>Add</button>


       <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            list.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.phone}</td>
                <td><button onClick={() => navigate(`/employee/edit/${emp._id}`)}>Edit</button>
                <button onClick={() => deleteEmployee(emp._id)}>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
       </table>
      
    </div>
  )
}

export default EmployeeListPage
