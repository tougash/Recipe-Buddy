import React, { useState } from 'react';
import '../styling/view_recipe_screen_style.css';

function RecipeInformation({info}) {
    return (
        <>
        <div id="recipe-info">
            <p>Prep Time: {info.prepTime} min</p>
            <p>Cook Time: {info.cookTime} min</p>
            <p>Total Time: {info.prepTime + info.cookTime} min</p>
            <p>Servings: {info.totalServings}</p>
        </div>
        </>
    );
}

export default RecipeInformation;