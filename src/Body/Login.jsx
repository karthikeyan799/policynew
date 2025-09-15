import React, { useContext, useState } from 'react'
// import './Body/Login.css'
import '../Body/Login.css'
import { AuthContext } from './AuthProvider';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login, isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login(username, password);
        if (success) {
            navigate("/");
            setIsLoggedIn(true);
        }
        else alert("Invalid crenditial");
    };

    // ConstantSourceNode 
    return (
        <div className='container-fluid log'>

            <form className='form row' onSubmit={handleSubmit}>
                <div className='col-6 dimg'>
                    <img className="img" src="src/assets/3d-cartoon-baby-genius-photo.jpg" alt="bad" /> </div>
                <div className='col-6 dform'>
                    <h2 className='login'>Login</h2><hr />
                    <div className='row'>
                        <label htmlFor="" className='control-label'>UserName</label>
                        <div className='input-group-container'>

                            <input type="text" placeholder='User Name' value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                 className='form-control' name="username" id="username" required/>
                                 {}
                        </div>

                    </div>
                    <div className='row mt-2'>
                        <label htmlFor="">password</label>
                        <div className='input-group-container'>
                            <input type="text" className='form-control'
                                value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' name="password" id="password" />
                        </div>

                    </div>
                    <p className='p'>
                        Don't have an Account? <a href="#">Register</a>
                    </p>
                    <div>
                        <button className='btn btn-success' type='submit'>LogIn</button>
                    </div>
                </div>
            </form>

        </div >
    )
}
