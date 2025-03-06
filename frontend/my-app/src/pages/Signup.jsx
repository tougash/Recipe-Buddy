import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/login_screen_style.css';

import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const BACKEND_URL = "http://localhost:8080";

function Signup() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const validateEmail = (email) => {
        // Regular expression for validating an email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateEmail(email)) {
            setError("Invalid email format.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        
        const signupData = {
            username: username,
            password: password,
            email: email || "NA@NA.NA"
        };

        const response = await fetch(`${BACKEND_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData),
        });

        if (!response.ok) {
            setError(response);
        }
    
        console.log(signupData);
        console.log("Created Account!");
        navigate('/Login');
    };

    const handleLoginClick = (event) => {
        event.preventDefault();
        navigate('/Login');
    }

    return (
        <div>  
            <main>
                <div id="content">
                    <h1>Hello! Register to get started!</h1>
                    <input 
                        type="text" 
                        id="username" 
                        className='login_field'
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input 
                        type="email" 
                        id="email" 
                        className='login_field'
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input 
                        type="password" 
                        id="password" 
                        className='login_field'
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <input 
                        type="password" 
                        id="confirm-password" 
                        className='login_field'
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                    {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                    <button id="submit" onClick={handleSubmit}>Register</button>
                </div>
            </main>
            <footer style={{'backgroundColor': 'white', 'marginBottom': '80%'}}>
                <p>Already have an account? <a href="#" onClick={handleLoginClick}>Login Now</a></p>
            </footer>
        </div>
    );
}

export default Signup;
