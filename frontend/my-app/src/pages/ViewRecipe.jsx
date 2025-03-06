import { useState } from "react";
import '../styling/view_recipe_screen_style.css';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";
import ReactStars from 'react-rating-stars-component';

import Header from "../components/Header";
import Tag from "../components/Tag";
import SideBar from "../components/Sidebar";
import SaveShareButtons from "../components/SaveShareButtons";
import RecipeInformation from "../components/RecipeInformation";
import IngredientsList from "../components/IngredientsList";
import InstructionsList from "../components/InstructionsList";

import Review from "../components/Review";
import { useNavigate, Link, useLocation} from 'react-router-dom';
import { useRef } from 'react';

const ViewRecipe = () => {
    let navigate = useNavigate();
    const [count, setCount] = useState(0);

    const location = useLocation();
    const data = location.state;
    const increment = () => setCount(count + 1);

    const section1 = useRef(null)

    const ratingChanged = (newRating) => {
        console.log(newRating);
        };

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
                <div className="rating-container">
                    <label>Rating: </label>
                    <ReactStars
                        count={5}
                        onChange={ratingChanged}
                        size={24}
                        activeColor="#ffd700"
                    />
                    <select id="review-rating">
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>

            </form>
            <button id="review-submit-button">Submit</button>
        </div>
        </main>
    </>
  );
};

export default ViewRecipe;
