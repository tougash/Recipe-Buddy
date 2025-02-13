import React, { useState } from 'react';

import '../styling/settings_screen_style.css';

import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const Settings = () => {
    const [username, setUsername] = useState("InventiveChef56");
    const [bio, setBio] = useState("Hello!! I'm here to share some of my favourite recipes from my grandmother's cookbook. Hope you all enjoy :D");
    const [email, setEmail] = useState("coreypeterson123@hotmail.com");
    const [newEmail, setNewEmail] = useState("");
    const [pw, setPw] = useState("");
    const [newPw, setNewPw] = useState("");
    const [errors, setErrors] = useState({});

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
    
        if (field === "newPw" && (!newPw || newPw !== pw || newPw.length < 6)) {
            errors.password = "Password must be at least 6 characters long. Make sure you re-type it the same way.";
        }

        return errors;
    };

    const handleProfileChange = () => {
        const validationErrors = { ...validateForm("username"), ...validateForm("bio")};
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            alert("Profile updated successfully!");
            console.log("New username: "+username+"\nNew bio: "+bio);
            setErrors({});
        }
    };

    const handleEmailChange = () => {
        const validationErrors = validateForm("newEmail");
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setEmail(newEmail);
            setNewEmail("");
            alert("Email updated successfully!");
            console.log("Email: " + email + " -> " + newEmail);
            setErrors({});
        }
    };

    const handlePasswordChange = () => {
        const validationErrors = validateForm("newPw");
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setPw(newPw);
            setNewPw("");
            alert("Password updated successfully!");
            console.log("Password: "+ pw + " -> " + newPw);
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
                        <label for="old_pw">Current password</label>
                        <input 
                            className='field' 
                            id='old_pw' 
                            value={pw}
                            onChange={(e) => setPw(e.target.value)}

                        />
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
