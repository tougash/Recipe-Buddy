import React, { useState, useEffect } from 'react';

import { jwtDecode } from 'jwt-decode'; 

import '../styling/settings_screen_style.css';

import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";

const BACKEND_URL = "http://localhost:8080";

const Settings = () => {
    const [username, setUsername] = useState("");
    const [bio, setBio] = useState("");
    const [email, setEmail] = useState("coreypeterson123@hotmail.com");
    const [newEmail, setNewEmail] = useState("");
    const [newPw, setNewPw] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const token = localStorage.getItem('jwt');
        if (token) {
            const decoded = jwtDecode(token); 
            setUsername(decoded.username);
            setBio(decoded.bio);
            setEmail(decoded.email);
        }
    }, []);

    const validateForm = (field) => {
        const errors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
        if (field ==="username" && (username.length < 2 || username.length >= 20)) {
            errors.username = "Username must be 2-20 characters in length. ";
        }

        if (field === "bio" && (bio.length >= 200)) {
            errors.username = "Your bio must not exceed 200 characters.";
        }

        if (field === "newEmail" && (!newEmail || !emailRegex.test(newEmail))) {
            errors.email = "Please enter a valid email.";
        }
    
        if (field === "newPw" && (!newPw || newPw.length <= 6)) {
            errors.password = "Password must be at least 6 characters long. Make sure you re-type it the same way.";
        }

        return errors;
    };

    const handleProfileChange = async(event) => {
        event.preventDefault();
        const validationErrors = { ...validateForm("username"), ...validateForm("bio")};

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            const updateData = {
                username: username,
                bio: bio
            };
            
            let token = localStorage.getItem('jwt');
            
            const response = await fetch(`${BACKEND_URL}/profile/update_profile`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify(updateData),
            });
    
            if (!response.ok) {
                setErrors(response);
            }

            // Store jwt token for future use
            token = await response.text();
            localStorage.setItem('jwt', token);
            console.log('JWT saved in local storage:', token);
        
            console.log(updateData);
            console.log("Updated Account!");

            alert("Profile updated successfully!");

            setErrors({});
        }
    };

    const handleEmailChange = async() => {
        const validationErrors = validateForm("newEmail");
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            const updateData = {
                email: newEmail
            };
            
            let token = localStorage.getItem('jwt');
            
            const response = await fetch(`${BACKEND_URL}/profile/update_email`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify(updateData),
            });
    
            if (!response.ok) {
                setErrors(response);
            }

            // Store jwt token for future use
            token = await response.text();
            localStorage.setItem('jwt', token);
            console.log('JWT saved in local storage:', token);
        
            console.log(updateData);
            console.log("Updated Account!");

            alert("Email updated successfully!");

            setEmail(newEmail);
            setNewEmail("");

            setErrors({});
        }
    };

    const handlePasswordChange = async() => {
        const validationErrors = validateForm("newPw");
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            const updateData = {
                password: newPw
            };
            
            let token = localStorage.getItem('jwt');
            
            const response = await fetch(`${BACKEND_URL}/profile/update_password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify(updateData),
            });
    
            if (!response.ok) {
                setErrors(response);
            }

            // Store jwt token for future use
            token = await response.text();
            localStorage.setItem('jwt', token);
            console.log('JWT saved in local storage:', token);
        
            console.log(updateData);
            console.log("Updated Account!");

            setNewPw("");
            
            alert("Password updated successfully!");

            setErrors({});
        }
    };

    return (
        <>
        <SideBar/>
        <Header />
            <main>
                <h2>Your Settings</h2>

                <div className="settings_container">
                    <h3>Edit Profile Details</h3>
                    <div className='settings_area'>
                        <label for="username">Username</label>
                        <input 
                            className='field' 
                            id='username' 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        {errors.username && (
                            <span className='error'>{errors.username}</span>
                        )}
                    </div>
                    
                    <div className='settings_area'>
                        <label for="bio">Bio</label>
                        <textarea 
                            className='field bio-edit' 
                            id='bio' 
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                        />
                        {errors.bio && (
                            <span className='error'>{errors.bio}</span>
                        )}
                        <button className='settings_change' id="save_profile" onClick={handleProfileChange}>Save profile details</button>
                    </div>
                </div>

                <div className="settings_container">
                    <h3>Account Information</h3>
                    <div className='settings_area'>
                        <h4>Update your email address</h4>
                        <label for="old_email">Current email</label>
                        <input 
                            className='field' 
                            id='old_email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            readOnly
                        />
                        <label for="new_email">New email</label>
                        <input 
                            className='field' 
                            id='new_email'
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                        />
                        {errors.email && (
                            <span className='error'>{errors.email}</span>
                        )}
                        <button className='settings_change' id='save_email' onClick={handleEmailChange}>Save email</button>
                    </div>

                    <div className='settings_area'>
                        <h4>Update your password</h4>
                        <label for="new_pw">New password</label>
                        <input 
                            className='field' 
                            id='new_pw' 
                            value={newPw}
                            onChange={(e) => setNewPw(e.target.value)}
                        />
                        <label for="new_pw_redo">Re-type new password</label>
                        <input 
                            className='field' 
                            id='new_pw_redo'
                        />
                        {errors.password && (
                            <span className='error'>{errors.password}</span>
                        )}
                        <button className='settings_change' id="save_password" onClick={handlePasswordChange}>Save password</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Settings;
