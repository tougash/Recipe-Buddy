import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';

const BACKEND_URL = "http://localhost:8080";

const InstructionInput = () =>
{
    var [instruction,setValue] = useState('');
    
    return(
            <li> <input type="text" className="is_input new_recipe_field" placeholder="New Instruction" value = {instruction} onChange={(e)=>setValue(e.target.value)}></input></li>
        );}

export default InstructionInput;