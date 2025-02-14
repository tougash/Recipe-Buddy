import React, { useState } from 'react';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

function SaveShareButtons() {
    return (
        <div className="options">
            <div className="circle-shape" id="save-recipe-button"> 
                <FaBookmark id="icon" />
            </div>
            <div className="circle-shape"> 
                <FaShare id="icon" />
            </div>
        </div>
    );
}

export default SaveShareButtons;