import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AddEmployee = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [phone, setPhone]= useState("");
    const [form, setForm] =useState({
        name:"",
        email:"",
        department:"",
        phone:""
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    }
    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch("http://localhost:5000/api/employees", {
            method:"POST",
            headers:{
                "Content-Type" : "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
        });
        alert("Employee added successfully");
        navigate("/employees");

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type='text'  onChange={handleChange} name='name' placeholder='name' />
            <input type='email'
            onChange={handleChange}
            name='email' placeholder='email' /> 
            <input type='text' 
             onChange={handleChange}
            name='department' placeholder='department' />
            <input type='text' 
           onChange={handleChange}
            name='phone' placeholder='Phone' />
            <button>Save</button>
            <Link >Goto employee list</Link>

        </form>
      
    </div>
  )
}

export default AddEmployee
