import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';

const BACKEND_URL = "http://localhost:8080";

function IngredientInput(props)
{
    // Update the array state of parent if a change is made to a particular input field
    function update (value, type)
    {        
        if(type == 0)
        {
            const newArray = [...props.measurements];
            newArray[props.id] = value;
            props.update_measurements(newArray);
        }
        else if(type == 1)
        {
            const newArray = [...props.units];
            newArray[props.id] = value;
            props.update_units(newArray);
        }
        else
        {
            const newArray = [...props.ingredients];
            newArray[props.id] = value;
            props.update_ingredients(newArray);
        }
    }

    return(
        <li className='ingredient_row'>
            <input type="number" min="0" step="any" className="qntty_input new_recipe_field" value = {props.measurements[props.id]} onChange={(e) => {update(e.target.value, 0)}}></input>
            <select id="ingredient_input" value = {props.units[props.id]} onChange={(e) => {update(e.target.value, 1)}}>
                <option value="none"></option>
                <option value="tsp">Tsp</option>
                <option value="tbsp">Tbsp</option>
                <option value="cups">Cups</option>
                <option value="mL">mL</option>
                <option value="Litre">Litres</option>
            </select>
            <input type="text" className="ig_input new_recipe_field" id="ingredient_input" value = {props.ingredients[props.id]} onChange={(e) => {update(e.target.value, 2)}}></input>
        </li>);}

export default IngredientInput;