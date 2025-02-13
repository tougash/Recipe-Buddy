import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';

const BACKEND_URL = "http://localhost:8080";

function IngredientInput()
{
    var [measurement,setMeasurement] = useState(0);
    var [unit,setUnit] = useState(''); 
    var [ingredient,setIngredient] = useState(''); 
    return(
        <li className='ingredient_row'>
            <input type="number" min="0" step="any" className="qntty_input new_recipe_field" placeholder = "0" value = {measurement} onChange={(e)=>setMeasurement(e.target.value)}></input>
            <select id="ingredient_input" value = {unit} onChange={(e)=>setUnit(e.target.value)}>
                <option value="none"></option>
                <option value="tsp">Tsp</option>
                <option value="tbsp">Tbsp</option>
                <option value="cups">Cups</option>
                <option value="mL">mL</option>
                <option value="Litre">Litres</option>
            </select>
            <input type="text" placeholder="Ingredient" className="ig_input new_recipe_field" id="ingredient_input" value = {ingredient} onChange={(e)=>setIngredient(e.target.value)}></input>
        </li>
);}

export default IngredientInput;