import { useState } from "react";
import '../styling/saved_recipes_screen_style.css';
import { FaSearch } from "react-icons/fa";

import Header from "../components/Header";
import SideBar from "../components/Sidebar";
import Tag from "../components/Tag";
import { useNavigate, Link } from 'react-router-dom';


const SavedRecipes = () => {
  const [count, setCount] = useState(0);
  let navigate = useNavigate();

  let GoToViewRecipe = navigate("/ViewRecipe");

  const increment = () => setCount(count + 1);
  const recipes = [
    {
        id: 1,
        name: "Grandma's Chicken Noodle Soup",
        author: "AmyPenguin",
        rating: "★★★★★ (511)",
        tags: ["Gluten-Free"],
    },
    {
        id: 2,
        name: "Sick Day Soup",
        author: "Benny124",
        rating: "★★★★ (29)",
        tags: ["Gluten-Free", "Quick"],
    },
    {
        id: 3,
        name: "Spicy Chicken Noodle Soup",
        author: "Polly_Foler",
        rating: "★★★★ (54)",
        tags: ["Gluten-Free", "Holiday"],
    },
    ];

  return (
    <>        
    <SideBar/>
    <Header />
        <div id="main_content">
            <h3 className="results_title">Saved Recipes</h3>
                <div className="results_container">
                    {recipes.map((recipe) => (
                        <div className="result_card" key={recipe.id}>
                            <div className="result_card_body">
                                <div className="result_card_text">
                                    <h4>
                                    <Link to="/ViewRecipe" state={recipe}>{recipe.name}</Link>
                                    </h4>
                                    <p>By <b>{recipe.author}</b></p>
                                    <p>{recipe.rating}</p>
                                </div>
                                <div className="result_img">
                                    <div className="rectangle_result" />
                                </div>
                            </div>

                            <div className="result_tags">
                                {recipe.tags.map((tag) => (
                                    <Tag key={tag} name={tag} onClick={() => console.log(`Clicked tag: ${tag}`)} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
        </div>
    </>
  );
};

export default SavedRecipes;
