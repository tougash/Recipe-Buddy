import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';

const BACKEND_URL = "http://localhost:8080";

function InstructionInput(props)
{
    // Update array in parent on change
    function update (value)
    {
        const newArray = [...props.instructions];
        newArray[props.id] = value;
        props.onChange(newArray);
    }
    
    return(
            <li> <input type="text" className="is_input new_recipe_field" placeholder="New Instruction" value = {props.instructions[props.id]} onChange={(e) => {update(e.target.value)}}></input></li>
        );}

export default InstructionInput;