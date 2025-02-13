import { useState } from "react";
import '../styling/view_recipe_screen_style.css';
import { FaSearch } from "react-icons/fa";

import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const ViewRecipe = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  return (
    <div>
        <SideBar/>
        <Header />
        <div class="flex-container top-container">
            <a class="icon back-button" onclick="navigateToSearchScreen()">
                <i class="fa fa-arrow-left"></i>
            </a>
            <div class="flex-container">
                <div class="mini-tag">Quick</div>
                <div class="mini-tag">Dinner</div>
                <div class="mini-tag">Vegetarian</div>
            </div>


        </div>
        <section id="hook-section">
    
        <div id="top-title-and-author">
        <h2>Recipe Title</h2>
        <p>By [Author Name]</p>
        </div>

        <div class="options">
            <div class="circle-shape" id="save-recipe-button"> 
                <a class="icon">
                    <i class="fa fa-bookmark"></i>
                </a>
            </div>
            <div class="circle-shape"> 
                <a class="icon">
                    <i class="fa fa-share"></i>
                </a>
            </div>
        </div>

        <nav>
            <a id= "nav-recipe" href= "#recipe-section">↓ Jump to Recipe</a>
        </nav>
        <div class="image-container"></div>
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
            <div class="review-header">
                <h3>Reviews </h3>
                <div>
                    <p>5.0 ★★★★ (1)</p>
                </div>

            </div>
            <div class="review-container">
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum accusantium vel laborum enim aut architecto delectus error, alias incidunt nam, possimus earum ab suscipit aspernatur exercitationem consectetur ducimus excepturi. Et?S</p>
                <p>5.0 ★★★★★</p>
                <p>- [Username]</p>
            </div>
            <form>
                <h4>Write A Review</h4>
                <textarea rows="3" id="review-comment"></textarea>
                <div class="rating-container">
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
            <button id="submit">Submit</button>
        </section>
    </div>
  );
};

export default ViewRecipe;
