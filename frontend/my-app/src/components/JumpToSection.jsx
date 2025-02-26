import React, { useState } from 'react';
import '../styling/view_recipe_screen_style.css';
import { RxHamburgerMenu } from "react-icons/rx";

function JumpToSection() {
    return (
        <>
        <nav>
            <a id= "nav-recipe" href= "#recipe-section">↓ Jump to Recipe</a>
        </nav>
        </>
    );
}

export default JumpToSection;