import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

import "../styling/search_screen_style.css";
import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag";
import AvgReview from "../helpers/AvgReview";

const BACKEND_URL = "http://localhost:8080";

const Search = () => {
    const [searchTags, setSearchTags] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    // Function to fetch recipes based on search query
    const fetchRecipes = async (query) => {
        if (!query) return; 
        try {
            const response = await fetch(`${BACKEND_URL}/recipes/search/${query}`);
            if (!response.ok) {
                throw new Error("Retrieval failed");
            }
            const data = await response.json();
            console.log("Fetched recipes:", data);

            if (Array.isArray(data)) {
                setRecipes(data);
            } else {
                setRecipes([]);
            }
        } catch (error) {
            console.error("Error: something went wrong.", error);
        }
    };
    const handleInputChange = (event) => {
        setSearchQuery(event.target.value);
    };

    const handleEnterKeyPress = (event) => {
        if (event.key === "Enter") {
            fetchRecipes(searchQuery);
        }
    };

    return (
        <>
            <SideBar />
            <Header />
            <div id="main_content">
                <div className="search_container_result">
                    <div className="search_row">
                        <input
                            type="text"
                            placeholder="Search keywords"
                            className="search_bar"
                            value={searchQuery}
                            onChange={handleInputChange}
                            onKeyDown={handleEnterKeyPress}
                        />
                        <button className="search_button" onClick={() => fetchRecipes(searchQuery)}>
                            <FaSearch />
                        </button>
                    </div>

                    <div className="search_result_tag_container">
                        {searchTags.map((tag) => (
                            <Tag key={tag} name={tag} onClick={() => console.log(`Clicked: ${tag}`)} />
                        ))}
                    </div>
                </div>

                <h3 className="results_title">Search Results</h3>
                <div className="results_container">
                    {recipes.length > 0 ? (
                        recipes.map((recipe) => (
                            <div className="result_card" key={recipe._id || Math.random()}>
                                <div className="result_card_body">
                                    <div className="result_card_text">
                                        <h4>
                                            <Link to="/ViewRecipe" state={recipe}>{recipe.name}</Link>
                                        </h4>
                                        <p>By <b>{recipe.authorDetails?.username || "Unknown"}</b></p>
                                        <p>Rating </p>
                                        <AvgReview />
                                    </div>
                                    <div className="result_img">
                                        <div className="rectangle_result" />
                                    </div>
                                </div>

                                {/* Display recipe tags if available */}
                                <div className="result_tags">
                                    {recipe.tags?.length > 0 ? (
                                        recipe.tags.map((tag, index) => (
                                            <Tag key={index} name={tag} onClick={() => console.log(`Clicked tag: ${tag}`)} />
                                        ))
                                    ) : (
                                        <p>No tags</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No recipes found</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default Search;