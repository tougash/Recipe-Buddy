import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styling/new_recipe_screen_style.css';

const BACKEND_URL = "http://localhost:8080";

function NewRecipe()
{
    return (
        <div>
            <header>
                <h1>Recipe Buddy</h1>
                <a class="icon" onclick="openNav()">
                    <i class="fa fa-bars"></i>
                </a>
            </header>

            <main>
                <div>
                    <h2>
                        <input type="text" placeholder="Recipe Name" class="r_name" id="r_name"></input>
                    </h2>
                </div>

                <div>
                    <h3>Image</h3>
                    <div  class="r_image">
                        <img id="recipe_image" src="images/lasagna.png"></img>
                        <input type="file" id ="file_input" accept="image/*"></input>
                    </div>
                </div>

                <div>
                    <h3 class = "subtitle">Description</h3>
                    <textarea rows="5" cols="80" id = "description"></textarea>
                </div>

                <div>
                    <h3>Ingredients</h3>
                    <div class="ingredients">
                        <ul>
                            <li id = "ingredient_list">
                                <input type="number" min="0" step="any" class="qntty_input" placeholder = "0" id="ingredient_input"></input>
                                <select id="ingredient_input">
                                    <option value="none"></option>
                                    <option value="tsp">Tsp</option>
                                    <option value="tbsp">Tbsp</option>
                                    <option value="cups">Cups</option>
                                    <option value="mL">mL</option>
                                    <option value="Litre">Litres</option>
                                </select>
                                <input type="text" placeholder="Ingredient" class="ig_input" id="ingredient_input"></input>
                            </li>
                        </ul>
                        <button type="button" class="my_button" id="add_ingredient">New Ingredient</button>
                    </div>
                </div>

                <div >
                    <h3>Instructions</h3>
                    <div class="instructions">
                        <ol id = "instruction_list">
                            <li><input type="text" class="is_input" placeholder="New Step"></input></li>
                            <li><input type="text" class="is_input" placeholder="New Step"></input></li>
                        </ol>
                        <button type="button" class="my_button" id="add_instruction">Add a Step</button>
                    </div>
                    <div class="complete_button"><button type="button" class="my_button" id ="complete_button">Complete</button></div>
                </div>
            </main>
            <script src="new_recipe_screen.js"></script>
        </div>
    );
}

export default NewRecipe;