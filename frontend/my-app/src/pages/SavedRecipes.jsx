import { useState } from "react";
import '../styling/saved_recipes_screen_style.css';
import { FaSearch } from "react-icons/fa";

const SavedRecipes = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  return (
    <div>
        <h2>Saved Recipes</h2>
        <div class="results_container">
            <div class="result_card">
                <div class="result_card_body">
                    <div class="result_card_text">
                        <h4><a href="view_recipe_screen.html">Grandma's Chicken Noodle Soup</a></h4>
                        <p>By <b>AmyPenguin</b></p>
                        <p>★★★★★ (511)</p>
                    </div>
                    <div class="result_img">

                        <div id="rectangle"></div>

                        <div class="options">
                            <div class="circle-shape bookmark"> 
                                <a class="icon-button">
                                    <i class="fa fa-bookmark"></i>
                                </a>
                            </div>
                            <div class="circle-shape "> 
                                <a class="icon-button">
                                    <i class="fa fa-share"></i>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>

                <div class="result_tags">
                    <div class="mini_tag">Gluten-Free</div>
                </div>
            </div>

            <div class="result_card">
                <div class="result_card_body">
                    <div class="result_card_text">
                        <h4><a href="view_recipe_screen.html">Sick Day Soup</a></h4>
                        <p>By <b>Benny124</b></p>
                        <p>★★★★ (29)</p>
                    </div>
                    <div class="result_img">
                        <div id="rectangle"></div>

                        <div class="options">
                            <div class="circle-shape bookmark"> 
                                <a class="icon-button">
                                    <i class="fa fa-bookmark"></i>
                                </a>
                            </div>
                            <div class="circle-shape"> 
                                <a class="icon-button">
                                    <i class="fa fa-share"></i>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
                <div class="result_tags">
                    <div class="mini_tag">Gluten-Free</div>
                    <div class="mini_tag">Quick</div>
                </div>
            </div>

            <div class="result_card">
                <div class="result_card_body">
                    <div class="result_card_text">
                        <h4><a href="view_recipe_screen.html">Spicy Chicken Noodle Soup</a></h4>
                        <p>By <b>Polly_Foler</b></p>
                        <p>★★★★ (54)</p>
                    </div>
                    <div class="result_img">
                        <div id="rectangle"></div>

                        <div class="options">
                            <div class="circle-shape bookmark"> 
                                <a class="icon-button">
                                    <i class="fa fa-bookmark"></i>
                                </a>
                            </div>
                            <div class="circle-shape"> 
                                <a class="icon-button">
                                    <i class="fa fa-share"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="result_tags">
                    <div class="mini_tag">Gluten-Free</div>
                    <div class="mini_tag">Holiday</div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default SavedRecipes;
