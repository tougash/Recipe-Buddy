import { useState } from "react";
import '../styling/view_recipe_screen_style.css';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

import Header from "../helpers/Header";
import Tag from "../helpers/Tag";
import SideBar from "../helpers/Sidebar";
import SaveShareButtons from "../helpers/SaveShareButtons";
import RecipeInformation from "../helpers/RecipeInformation";
import IngredientsList from "../helpers/IngredientsList";
import InstructionsList from "../helpers/InstructionsList";
import Rating from "../helpers/ReviewRating";

import Review from "../helpers/Review";
import { useNavigate, Link, useLocation} from 'react-router-dom';
import { useRef } from 'react';

const ViewRecipe = () => {
    let navigate = useNavigate();
    const [count, setCount] = useState(0);
    const [rating, setRating] = useState(0)

    const location = useLocation();
    const data = location.state || { name: "Placeholder", author: "User", tags: [] };
    const increment = () => setCount(count + 1);

    const section1 = useRef(null)

    const recipe = {
        name: data.name,
        author: data.author,
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error quasi reiciendis modi neque similique quaerat? Suscipit laborum sint accusantium quam animi. Eaque aliquam beatae dolores sit eligendi quia accusamus sint.",
        info: {
            prepTime: 12,
            cookTime: 15,
            totalServings: 6

        },
        ingredients: [ 
            {
                id: 0,
                name: "pasta",
                measurement: "g",
                value: 500
            }, 
            {
                id: 1,
                name: "tomato sauce",
                measurement: "ml",
                value: 500
            }, 
            {
                id: 2,
                name: "cheese",
                measurement: "g",
                value: 100
            },
        ], 
        instructions: [
             { id: 0,
                step: "Lorem ipsum dolor sit amet, consectetur "}, 
             {id: 1,
                step: "Odi corpori, natus facilis laudantium."},
                {
                    id: 2,
             step: "Quir ioio, natus facilis soop."
                }
            ]
    }

    const handleNavBackClick = async (event) => {
        event.preventDefault();
        navigate(-1);
    }

  return (
    <>
        <SideBar/>
        <Header />
        <main>
        <div className="top-container">
            <div>
            <FaArrowLeft id="icon" onClick={handleNavBackClick}/>
            </div>

            <div className="flex-container">
                {data.tags.map((tag) => (
                    <Tag key={tag} name={tag} />
                ))}
            </div>
        </div>
        
        <div id="hook-section">
        <h1>{recipe.name}</h1>
        <p>By {recipe.author}</p>
        <SaveShareButtons/>
        <div className="image-container"></div>
        <p className="view_r_description">{recipe.description}</p>


        </div>
        <RecipeInformation info={recipe.info}/>

        <IngredientsList ingredients={recipe.ingredients}/>
        <InstructionsList instructions={recipe.instructions}/>
    

        <div id="review-section">
                <h3 className="view_sec_title">Reviews </h3>
            <div className="reviews-container">
                <Review/>
                <Review/>
            </div>

            <form>
                <h3>Write A Review</h3>
                <textarea rows="3" id="review-comment" placeholder="Write a comment..."></textarea>
                <Rating rating={rating} setRating={setRating} />

            </form>
            <button id="review-submit-button">Submit</button>
        </div>
        </main>
    </>
  );
};

export default ViewRecipe;
