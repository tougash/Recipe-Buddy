import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchTags } from "../redux/tagsSlice";
import IngredientInput from '../helpers/IngredientInput.jsx';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';
import '../styling/tag_select_style.css';
import InstructionInput from '../helpers/InstructionInput.jsx';
import Header from "../helpers/Header.jsx";
import SideBar from "../helpers/Sidebar.js";
import TagSelect from "../helpers/TagSelect"
import { jwtDecode } from 'jwt-decode';

const BACKEND_URL = "http://localhost:8080";


function NewRecipe()
{
    const new_recipe = {name:"", authorId:0,description:"", prepTime:0,cookTime:0,serves:0, instructions:[], ingredient_list:[], tags:[], image:[]}
    const dispatch = useDispatch();
    const allTags = useSelector((state) => state.tags.items);
    const tagsStatus = useSelector((state) => state.tags.status);
    useEffect(() => {
        if (tagsStatus === "idle") {
                    dispatch(fetchTags());
                }
    }, [tagsStatus, dispatch]);

    // Inputs from this class
    var [recipe_name, setName] = useState('New Recipe');
    var [image, setImage] = useState(require("../assets/lasagna.png"));
    var [imageData, setImageData] = useState('')
    var [description, setDescription] = useState('');
    var [prepTime, setPrep] = useState(0);
    var [cookTime, setCook] = useState(0);
    var [serves, setServes] = useState(0);
    
    const [selectedTags, setSelectedTags] = useState([]); // Store the selected tag

    let navigate = useNavigate();
    const [error, setError] = useState(null);

    // Inputs from IngredientInput components
    var [measurements, update_measurements] = useState([]);
    var [units, update_units] = useState([]);
    var [ingredients, update_ingredient] = useState([]);
    var [ingredient_components, set_ingredients_components] = useState([<IngredientInput key ={0} ingredients={ingredients} update_ingredients={update_ingredient} measurements ={measurements} update_measurements={update_measurements} units = {units} update_units = {update_units} id = {0}/>]);
    
    // Inputs from Instruction Input components
    var [instruction_list, update_instruction_list] = useState([]);
    var [instruction_components, set_instruction_components] = useState([<InstructionInput key ={0} instructions = {instruction_list} onChange={update_instruction_list} id={0}/>]);

    // Add new ingredient variables to arrays, then add Ingredient input field
    const add_ingredient_component = () => {
        update_measurements(measurements.concat(0));
        update_units(units.concat(""));
        update_ingredient(ingredients.concat(""));
        set_ingredients_components(ingredient_components.concat(<IngredientInput key ={ingredient_components.length} ingredients={ingredients} update_ingredients={update_ingredient} measurements ={measurements} update_measurements={update_measurements} units = {units} update_units = {update_units} id = {ingredient_components.length}/>));
    }

    // Add new instruction variable to arrays, then add Instruction input field
    const add_instruction_component = () => {
        update_instruction_list(instruction_list.concat(''))
        set_instruction_components(instruction_components.concat(<InstructionInput key ={instruction_components.length} instructions ={instruction_list} onChange={update_instruction_list} id={instruction_components.length}/>));
    }

    const handleTagClick = (tag) => {
        if(!selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.concat(tag)); // Store the clicked tag
        }
        else
        {
            setSelectedTags(selectedTags.filter(e => e !== tag))
        }
    };

    async function swapImage(e)
    {
        try
        {
            setImage(URL.createObjectURL(e.target.files[0]));
            var base64 = await readFileDataAsBase64(e)
            setImageData(base64)
        }
        catch(e)
        {
            console.log(e);
        }
    }

    function readFileDataAsBase64(e) {
        const file = e.target.files[0];
    
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
    
            reader.onload = (event) => {
                resolve(event.target.result);
            };
    
            reader.onerror = (err) => {
                reject(err);
            };
    
            reader.readAsDataURL(file);
        });
    }

    // Put all information from state variables into one object
    const collectInfo = async(event)=>
    {
        event.preventDefault();
        const token = localStorage.getItem('jwt');
        if (token) {
            const decoded = jwtDecode(token); 
            new_recipe.authorId = decoded.userId;
        }
        else{
            setError("Error creating recipe.")
            return
        }
        new_recipe.name = recipe_name;
        new_recipe.description = description;
        new_recipe.prepTime = prepTime;
        new_recipe.cookTime = cookTime;
        new_recipe.serves = serves;
        new_recipe.instructions = instruction_list;
        new_recipe.tags = selectedTags;
        //console.log(imageData)
        new_recipe.image = imageData;
        for(let i = 0; i < ingredient_components.length; i++)
        {
            new_recipe.ingredient_list.push({value:measurements[i],unit:units[i], ingredient:ingredients[i]});
        }
        
        try{
            const token = localStorage.getItem('jwt');
            const response = await fetch(`${BACKEND_URL}/recipe_auth/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`
                },
                body: JSON.stringify(new_recipe),
            });
            if (!response.ok) {
                setError(response);
            }
        }
        catch
        {
            setError("Error Creating Recipe")
        }
        navigate('/SavedRecipes');  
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
                    <div className='prep_row'>
                        <div className='prep_row'>
                            <p>Prep Time:(min.)</p>
                            <input type='number' step = "1" className="qntty_input new_recipe_field" value = {prepTime} onChange={(e)=>setPrep(e.target.value)}></input>
                        </div>
                        <div className='prep_row'>
                            <p>Cook Time:(min.)</p>
                            <input type='number' step = "1" className="qntty_input new_recipe_field" value = {cookTime} onChange={(e)=>setCook(e.target.value)}></input>

                        </div>
                        <div className='prep_row'>
                            <p>Serves:</p>
                            <input type='number' step = "1" className="qntty_input new_recipe_field" value = {serves} onChange={(e)=>setServes(e.target.value)}></input>
                        </div>
                    </div>
                    <textarea rows="5" cols="80" value = {description} onChange={(e)=>setDescription(e.target.value)}></textarea>
                </div>
                <h3 className='sec_subtitle'>Tags</h3>
                <div className="input_section">
                    <div className='tags-select-container'>
                        {allTags.map((tag) => (
                            <TagSelect key={tag._id} name={tag.name} onClick={handleTagClick} />
                        ))}
                    </div>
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
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            </main>
            <script src="new_recipe_screen.js"></script>
        </div>
    );
}

export default NewRecipe;