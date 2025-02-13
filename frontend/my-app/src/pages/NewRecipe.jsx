import React, { useState } from 'react';
import IngredientInput from '../components/IngredientInput';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';
import InstructionInput from '../components/InstructionInput.jsx';
import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const BACKEND_URL = "http://localhost:8080";


function NewRecipe()
{
    var [recipe_name, setName] = useState('New Recipe');
    var [image, setImage] = useState(require("../assets/lasagna.png"));
    var [description, setDescription] = useState('');
    var [ingredient_components, setIngredientList] = useState([<IngredientInput/>]);
    var [instruction_components, setInstructionList] = useState([<InstructionInput key={0} />]);

    const add_ingredient_component = event => {
        setIngredientList(ingredient_components.concat(<IngredientInput key={ingredient_components.length}/>));
    }
    
    const add_instruction_component = event => {
        setInstructionList(instruction_components.concat(<InstructionInput key={instruction_components.length}/>));
    }

    function swapImage(e)
    {
        try
        {
            setImage(URL.createObjectURL(e.target.files[0]));
        }
        catch(e)
        {
            console.log(e);
        }
    }

    function collectInfo()
    {
        const new_recipe = {}
        new_recipe.name = recipe_name;
        new_recipe.image = image;
        new_recipe.description = description;
        new_recipe.ingredients = []
        new_recipe.instructions = []
    }

    return (
        <div>
            <SideBar/>
            <Header />
            <main>
                <h2 className='title'>
                    <input type="text" value={recipe_name} onChange={(e)=>setName(e.target.value)} className="r_name"></input>
                </h2>
                <h3 className='sec_subtitle'>Image</h3>
                <div className ="input_section">
                    <div  className="r_image">
                        <img src={image}></img>
                        <input type="file" accept="image/*" onChange={swapImage}></input>
                    </div>
                </div>
                <h3 className='sec_subtitle'>Description</h3>
                <div className ="input_section">
                    <textarea rows="5" cols="80" value = {description} onChange={(e)=>setDescription(e.target.value)}></textarea>
                </div>
                <h3 className='sec_subtitle'>Ingredients</h3>
                <div className ="input_section">
                        <ul className="new_recipe_list">
                            {ingredient_components}
                        </ul>
                    <button className="new_recipe_button" onClick={add_ingredient_component}>New Ingredient</button>
                </div>
                <h3 className='sec_subtitle'>Instructions</h3>
                <div className ="input_section">
                        <ol className="new_recipe_list">
                            {instruction_components}
                        </ol>
                    <div><button className="new_recipe_button" onClick={add_instruction_component}>Add a Step</button></div>
                </div>
                <button className="complete_button" onClick={collectInfo}><b>Complete</b></button>
            </main>
            <script src="new_recipe_screen.js"></script>
        </div>
    );
}

export default NewRecipe;