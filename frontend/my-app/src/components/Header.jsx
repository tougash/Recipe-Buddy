import React, { useState } from 'react';
import '../styling/header_style.css';
import { RxHamburgerMenu } from "react-icons/rx";

function Header() {
    return (
        <>
        <header>
            <h1>Recipe Buddy</h1>
            <a className="icon">
                <RxHamburgerMenu />
            </a>
        </header>
        </>
    );
}

export default Header;