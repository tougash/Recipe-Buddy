import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/login_screen_style.css';

import Header from "../components/Header";
import SideBar from "../components/Sidebar";


const BACKEND_URL = "http://localhost:8080";

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        const userData = {
            username: username,
            password: password
        };
    
        const realUserData = {
            username: "123",
            password: "pass123"
        }
    
        if (userData.username === realUserData.username && userData.password === realUserData.password) {
            console.log(userData);  
            navigate('/home');
        }
        else {
            console.log(userData);  
            console.error("Invalid Login");
            setError('Login failed. Please try again.');
        }

        // Disable backend functionality
        return;

        event.preventDefault();

        try {
            const response = await fetch(`${BACKEND_URL}/auth`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            // Store jwt token for future use
            const token = await response.text();
            localStorage.setItem('jwt', token);
            console.log('JWT saved in local storage:', token);

            // Redirect to next page here !!!
            navigate('/home');

        } catch (error) {
            setError('Login failed. Please try again.');
            console.error('Error:', error);
        }
    };

    const handleSignupClick = async (event) => {
        event.preventDefault();
        
        navigate('/Register');
    }

    return (
        <div>
            <main>
                <div id="content">
                    <h1>Welcome back! Your recipes await!</h1>

                    <form id="login" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            className='login_field'
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            className='login_field'
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button id="submit" type="submit">
                            Login
                        </button>
                    </form>

                    {error && <div id="error-message" style={{textAlign: "center"}}>{error}</div>}
                </div>
            </main>

            <footer>
                <p>Don't have an account? <a onClick={handleSignupClick}>Register Now</a></p>
            </footer>
        </div>
    );
}

export default Login;
