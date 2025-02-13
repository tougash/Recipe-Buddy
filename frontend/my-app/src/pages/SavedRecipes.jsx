import { useState } from "react";
import '../styling/saved_recipes_screen_style.css';
import { FaSearch } from "react-icons/fa";

import Header from "../components/Header";
import SideBar from "../components/Sidebar";
import { Link } from 'react-router-dom';


const SavedRecipes = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  return (
    <>        
    <SideBar/>
    <Header />
        <div id="main_content">
            <h3 className="results_title">Saved Recipes</h3>
            <div className="results_container">
                <div className="result_card">
                    <div className="result_card_body">
                        <div className="result_card_text">
                            <h4>
                                <Link to="/ViewRecipe">Grandma's Chicken Noodle Soup</Link>

                            </h4>
                            <p>
                                By <b>AmyPenguin</b>
                            </p>
                            <p>★★★★★ (511)</p>
                        </div>
                    <div className="result_img">
                        <div className="rectangle_result" />
                    </div>
                </div>

                <div className="result_tags">
                    <div className="mini_tag">Gluten-Free</div>
                </div>
                </div>
                <div className="result_card">
                    <div className="result_card_body">
                        <div className="result_card_text">
                            <h4>
                                <a href="view_recipe_screen.html">Sick Day Soup</a>
                            </h4>
                            <p>
                                By <b>Benny124</b>
                            </p>
                            <p>★★★★ (29)</p>
                        </div>
                        <div className="result_img">
                            <div className="rectangle_result" />
                        </div>
                    </div>
                    <div className="result_tags">
                        <div className="mini_tag">Gluten-Free</div>
                        <div className="mini_tag">Quick</div>
                    </div>
                </div>
                <div className="result_card">
                    <div className="result_card_body">
                        <div className="result_card_text">
                            <h4>
                                <a href="view_recipe_screen.html">Spicy Chicken Noodle Soup</a>
                            </h4>
                            <p>
                                By <b>Polly_Foler</b>
                            </p>
                            <p>★★★★ (54)</p>
                        </div>
                        <div className="result_img">
                            <div className="rectangle_result" />
                        </div>
                    </div>
                    <div className="result_tags">
                        <div className="mini_tag">Gluten-Free</div>
                        <div className="mini_tag">Holiday</div>
                    </div>
                </div>
            </div>
        </div>
    </>
  );
};

export default SavedRecipes;
