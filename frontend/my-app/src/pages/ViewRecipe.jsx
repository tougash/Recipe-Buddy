import { useState } from "react";
import '../styling/view_recipe_screen_style.css';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

import Header from "../components/Header";
import Tag from "../components/Tag";
import SideBar from "../components/Sidebar";
import SaveShareButtons from "../components/SaveShareButtons";
import Review from "../components/Review";
import { useNavigate, Link, useLocation} from 'react-router-dom';

const ViewRecipe = () => {
    let navigate = useNavigate();
    const [count, setCount] = useState(0);

    const location = useLocation();
    const data = location.state;
    const increment = () => setCount(count + 1);

    const recipeTags = ["Quick", "Dinner", "Vegetarian"];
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
    
        <h1>{data.name}</h1>
        <p>By {data.author}</p>

        <SaveShareButtons/>

        <nav>
            <a id= "nav-recipe" href= "#recipe-section">↓ Jump to Recipe</a>
        </nav>

        <div className="image-container"></div>
            <p className="view_r_description">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error quasi reiciendis modi neque similique quaerat? Suscipit laborum sint accusantium quam animi. Eaque aliquam beatae dolores sit eligendi quia accusamus sint.</p>
        </div>

            <div id="recipe-info">
                <p>Prep Time: 10 min</p>
                <p>Cook Time: 25 min</p>
                <p>Total Time: 35 min</p>
                <p>Servings: 6</p>
            </div>


        <div id="ingredients">
            <h3 className="view_sec_title">Ingredients</h3>
            <ul className="view-list">
                <li>500g pasta</li>
                <li>500ml tomato sauce</li>
                <li>salt; <em>to taste</em></li>
                <li>100g cheese</li>
                <li>30ml tomato paste</li>
                <li>100g ricotta</li>
            </ul>
        </div>
    
        <div id="instructions">
            <h3 className="view_sec_title">Instructions</h3>
            <ol className="view-list">
                <li>Lorem ipsum dolor sit amet, consectetur .</li>
                <li>Odi corpori, natus facilis laudantium.</li>
                <li>Quir ioio, natus facilis soop.</li>
                <li> Quos corporis, laboriosam beatae vi.</li>
            </ol>

        </div>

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
