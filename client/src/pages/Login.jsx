import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async(e) => {
        e.preventDefault();

        // const email = e.target.elements.email.value;
        // const password = e.target.elements.password.value;
        const res = await fetch("http://localhost:5000/api/auth/login",{
            method:"POST",
            headers:{"Content-Type" : "application/json"},
            body: JSON.stringify({
                email,
                password
            })
        });
        const data = await res.json();

        if(data.token ){
            localStorage.setItem("token", data.token);
            navigate("/employees");
        }else{
            alert(data.message);
        }
    }
  return (
    <div>
         <div className='coontainer mt-5'>
        <div className='row justify-content-center'>
            <div className='col-md-4'>
                <div className='card-shadow'>
                    <div className='card-body'>
                        <div className='text-center'> Login</div>

                        <form onSubmit={handleSubmit}>
                            <div className='mb-2'>
                                <label className='form-label'>Email</label>
                                <input type='email' name='email' 
                                 className='form-control'
                                 value={email}
                                 onChange={(e) => setEmail(e.target.value)}
                                 required  />
                                  </div>

                                  <div className='mb-2'>
                                <label className='form-label'>Password</label>
                                <input type='password' name='password '
                                  className='form-control'
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  required  />
                                  </div>

                                  <button className='text-center'> login</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

      </div>
      
    </div>
  )
}

export default Login
