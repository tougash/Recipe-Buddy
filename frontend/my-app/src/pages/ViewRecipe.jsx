import { useState } from "react";
import '../styling/view_recipe_screen_style.css';
import { FaArrowLeft, FaSave, FaSearch, FaShare } from "react-icons/fa";

import Header from "../components/Header";
import SideBar from "../components/Sidebar";
import { RxArrowLeft } from "react-icons/rx";

const ViewRecipe = () => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
  
  return (
    <>
        <SideBar/>
        <Header />
        <main>
        <div className="top-container">
            <FaArrowLeft id="icon" />
            <div className="flex-container">
                <div className="mini-tag">Quick</div>
                <div className="mini-tag">Dinner</div>
                <div className="mini-tag">Vegetarian</div>
            </div>


        </div>
        <section id="hook-section">
    
        <div id="top-title-and-author">
        <h2>Recipe Title</h2>
        <p>By [Author Name]</p>
        </div>

        <div className="options">
            <div className="circle-shape" id="save-recipe-button"> 
                <FaSave id="icon" />
            </div>
            <div className="circle-shape"> 
                <FaShare id="icon" />

            </div>
        </div>

        <nav>
            <a id= "nav-recipe" href= "#recipe-section">↓ Jump to Recipe</a>
        </nav>
        <div className="image-container"></div>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error quasi reiciendis modi neque similique quaerat? Suscipit laborum sint accusantium quam animi. Eaque aliquam beatae dolores sit eligendi quia accusamus sint.</p>
        </section>

        <section id="recipe-section">
            <div id="recipe-info">
                <p>Prep Time: 10 min</p>
                <p>Cook Time: 25 min</p>
                <p>Total Time: 35 min</p>
                <p>Servings: 6</p>
            </div>
            <div id="ingredients">
                <h3>Ingredients</h3>
                <ul>
                    <li>500g pasta</li>
                    <li>500 ml tomato sauce</li>
                    <li>salt; <em>to taste</em></li>
                    <li>100g cheese</li>
                    <li>30 ml tomato paste</li>
                    <li>100 g ricotta</li>
                </ul>

            </div>
            <div id="instructions">
                <h3>Instructions</h3>
                <ol>
                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos corporis, laboriosam beatae vitae delectus, natus facilis laudantium.</li>
                    <li>Odi corpori, natus facilis laudantium.</li>
                    <li>Quir ioio, natus facilis soop.</li>
                    <li> Quos corporis, laboriosam beatae vitae delectus, natus facilis laudantium.</li>


                </ol>

            </div>
        </section>

        <section id="review-section">
            <div className="review-header">
                <h3>Reviews </h3>
                <div>
                    <p>5.0 ★★★★ (1)</p>
                </div>

            </div>
            <div className="review-container">
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum accusantium vel laborum enim aut architecto delectus error, alias incidunt nam, possimus earum ab suscipit aspernatur exercitationem consectetur ducimus excepturi. Et?S</p>
                <p>5.0 ★★★★★</p>
                <p>- [Username]</p>
            </div>
            <form>
                <h4>Write A Review</h4>
                <textarea rows="3" id="review-comment"></textarea>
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
            <button>Submit</button>
        </section>
        </main>
    </>
  );
};

export default ViewRecipe;
