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

    return (
        <div>
                <SideBar/>
                <Header />  
            <main>
                <div id="content">
                    <h1>Welcome back! Your recipes await!</h1>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button id="submit" type="submit">
                            Login
                        </button>
                    </form>

                    {error && <div id="error-message">{error}</div>}

                    <div className="line">
                        <span className="line-text">Or Login with</span>
                    </div>

                    <div id="social-media-buttons">
                        <button className="social-button">
                            <i className="fa-brands fa-facebook-f"></i>
                        </button>
                        <button className="social-button">
                            <i className="fa-brands fa-google"></i>
                        </button>
                        <button className="social-button">
                            <i className="fa-brands fa-apple"></i>
                        </button>
                    </div>
                </div>
            </main>

            <footer>
                <p>Don't have an account? <a href="signup_screen.html">Register Now</a></p>
            </footer>
        </div>
    );
}

export default Login;
