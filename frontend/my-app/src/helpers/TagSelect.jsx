import React, { useState } from 'react';
import { FaTimes, FaCircle } from "react-icons/fa";
import '../styling/tag_style.css';

const TagSelect = ({ name, onClick }) => {
    return (
        <div className='tag-check-container'>
            <input type='checkbox' className="tag-select" onClick={() => onClick(name)} id = {name}/>
            <label className = 'tag-label' htmlFor={name}>{name}</label>
        </div>
    );
};

export default TagSelect;