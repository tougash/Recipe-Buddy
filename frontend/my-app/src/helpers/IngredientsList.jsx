import React, { useState } from 'react';
import '../styling/view_recipe_screen_style.css';

function IngredientsList({ingredients}) {
    const ingredientsList = ingredients.map(ingredient => <li key={ingredient.id}>{ingredient.value} {ingredient.measurement} {ingredient.name}</li>);

    return (
        <>
            <div id="ingredients">
            <h3 className="view_sec_title">Ingredients</h3>
            <ul className="view-list">
                {ingredientsList}
            </ul>
            </div>
        </>
    );
}

export default IngredientsList;