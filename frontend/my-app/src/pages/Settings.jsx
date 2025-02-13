import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styling/settings_screen_style.css';

import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const Settings = () => {
    const [username, setUsername] = useState("InventiveChef56");
    const [bio, setBio] = useState("Hello!! I'm here to share some of my favourite recipes from my grandmother's cookbook. Hope you all enjoy :D");
    const [email, setEmail] = useState("coreypeterson123@hotmail.com");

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
                    </div>
                    
                    <div className='settings_area'>
                        <label for="bio">Bio</label>
                        <textarea 
                            className='field bio-edit' 
                            id='bio' 
                            value={bio}
                        />
                    </div>
                    <button className='settings_change'>Save profile details</button>
                </div>

                <div className="settings_container">
                    <h3>Account Information</h3>
                    <div className='settings_area'>
                        <label for="email">Email</label>
                        <input 
                            className='field' 
                            id='email' 
                            value={email}
                        />
                        <button className='settings_change'>Change email</button>
                    </div>

                    <div className='settings_area'>
                        <label for="old_pw">Old password</label>
                        <input className='field' id='old_pw' />
                        <label for="new_pw">New password</label>
                        <input className='field' id='new_pw' />
                        <label for="new_pw_redo">Re-type new password</label>
                        <input className='field' id='new_pw_redo' />
                        <button className='settings_change'>Change password</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Settings;
