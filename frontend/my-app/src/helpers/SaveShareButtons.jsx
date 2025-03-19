import React, { useState } from 'react';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

function SaveShareButtons({ userId, onSave }) {
    return (
        <div className="options">
            {
                userId ? 
                ( <div className="circle-shape" id="save-recipe-button" onClick={onSave}> 
                    <FaBookmark id="icon" />
                </div> ) :
                <></>
            }
            
            <div className="circle-shape"> 
                <FaShare id="icon" />
            </div>
        </div>
    );
}

export default SaveShareButtons;