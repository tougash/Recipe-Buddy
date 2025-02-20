import React, { useState } from 'react';
import { FaTimes, FaCircle } from "react-icons/fa";
import '../styling/tag_style.css';

const Tag = ({ name, onClick }) => {
    return (
        <button className="tag" onClick={() => onClick(name)}>
            {name}
        </button>
    );
};

export default Tag;