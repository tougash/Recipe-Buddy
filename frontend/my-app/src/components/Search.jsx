import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

import "../styling/search_screen_style.css";
import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag";

const BACKEND_URL = "http://localhost:8080";

const Search = () => {
    const [searchTags, setSearchTags] = useState([]);
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/recipes/7`);
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                
                // Ensure tags are correctly set from the API response
                const rdata = { ...data, tags: data.tags || [] };
                setRecipes([rdata]);
                console.log("322323", rdata);

            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };
        getRecipes();
    }, []);

    return (
        <>
            <SideBar />
            <Header />
            <div id="main_content">
                <div className="search_container_result">
                    <div className="search_row">
                        <input type="text" placeholder="Search keywords" className="search_bar" />
                        <Link to="/Search" className="search_button">
                            <FaSearch />
                        </Link>
                    </div>

                    <div className="search_result_tag_container">
                        {searchTags.map((tag) => (
                            <Tag key={tag} name={tag} onClick={() => console.log(`Clicked: ${tag}`)} />
                        ))}
                    </div>
                </div>

                <h3 className="results_title">Search Results</h3>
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

export default Search;