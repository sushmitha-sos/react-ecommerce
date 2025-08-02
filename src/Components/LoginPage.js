import React from 'react'
import { useState } from 'react';
import './LoginPage.css'
import { useNavigate } from 'react-router-dom';

function LoginPage() {

    const navigate = useNavigate();

    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");
    const [loggedIn, setLoggedIn] = useState(false)

    const handleSubmit = () => {

        if (username === 'sushmitha@gmail.com' && password === 'ecommerce123') {
            setLoggedIn(true);
            navigate("/Home");
        } else {
            alert("invalid Username or Password", username, password);

        }
    };


    return (
        <div>
            <br />
            <h1 className='heading'> <i className="fa fa-scribd" aria-hidden="true" style={{ color: 'blue' }}></i>    Shopifyie</h1>
            <br />
            <div className="card loginCard">
                <p className='pSignIn'>Sign In</p>
                <hr class="dropdown-divider" />

                <form>
                    <div className="form-group">
                        <label for="exampleInputEmail1"><b>Email address</b></label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" value={username} onChange={(e) => setusername(e.target.value)} />
                        <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
                    </div>
                    <div className="form-group">
                        <label for="exampleInputPassword1"><b>Password</b></label>
                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Password" value={password} onChange={(e) => setpassword(e.target.value)} />
                        <a href='#' className='forgotPass'><small id="emailHelp" className="form-text text-muted">Forget Password?</small></a>
                    </div>

                    <button type="submit" className="btn btn-primary loginButton" onClick={() => handleSubmit()}>Login</button>
                </form>

            </div>
            <div class="fixed-bottom ">

                <div class="card-footer text-body-secondary footerClass">
                    <a href='' style={{ marginRight: '20px' }}>Conditions of Use</a>
                    <a href='' style={{ marginRight: '20px' }}>Privacy Notice</a>
                    <a href=''>Help</a>
                    <br />
                    © 1996-2023, Shopifyie.com, Inc. or its affiliates
                </div>
            </div>
        </div>
    )
}

export default LoginPage
