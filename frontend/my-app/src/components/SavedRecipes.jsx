import { useState, useEffect } from "react";
import '../styling/saved_recipes_screen_style.css';

import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag";
import { useNavigate, Link } from 'react-router-dom';

const BACKEND_URL = "http://localhost:8080";

const SavedRecipes = () => {
  const [count, setCount] = useState(0);
  let navigate = useNavigate();

  //let GoToViewRecipe = navigate("/ViewRecipe");

  const increment = () => setCount(count + 1);
  const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/recipes/3`);
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                
                // Ensure tags are correctly set from the API response
                const rdata = { ...data, tags: data.tags || [] };
                setRecipes([rdata]);

            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };
        getRecipes();
    }, []);

  return (
    <>        
    <SideBar/>
    <Header />
        <div id="main_content">
        <h3 className="results_title">Your Saved Recipes</h3>
                <div className="results_container">
                    {recipes.map((recipe) => (
                        <div className="result_card" key={recipe._id}>
                            <div className="result_card_body">
                                <div className="result_card_text">
                                    <h4>
                                        <Link to="/ViewRecipe" state={recipe}>{recipe.name}</Link>
                                    </h4>
                                    <p>By <b>{recipe.authorDetails ? recipe.authorDetails.username : "Unknown"}</b></p>
                                    <p>Rating</p>
                                </div>
                                <div className="result_img">
                                    <div className="rectangle_result" />
                                </div>
                            </div>

                            {/* Display recipe tags if available */}
                            <div className="result_tags">
                                {recipe.tags && recipe.tags.length > 0 ? (
                                    recipe.tags.map((tag, index) => (
                                        <Tag key={index} name={tag} onClick={() => console.log(`Clicked tag: ${tag}`)} />
                                    ))
                                ) : (
                                    <p>No tags</p>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
        </div>
    </>
  );
};

export default SavedRecipes;
