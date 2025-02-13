import React, { useState } from 'react';
import '../styling/header_style.css';
import { RxHamburgerMenu } from "react-icons/rx";
import SideBar from "./Sidebar"

function Header() {
    return (
        <>
        <header>
            <h1>Recipe Buddy</h1>
        </header>
        </>
    );
}

export default Header;