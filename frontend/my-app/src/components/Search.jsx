import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

import "../styling/search_screen_style.css";
import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag";

const BACKEND_URL = "http://localhost:8080";

const Search = () => {
    const [searchTags, setSearchTags] = useState([]); // Tags selected for search

    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/recipes/1`);
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                const rdata = { ...data, tags: [] };
                setRecipes([rdata]);
            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };

        getRecipes();
    }, []);

    /*const recipes = [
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
    ];*/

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
                                    <p>By <b>{recipe.authorId}</b></p>
                                    <p>Rating</p>
                                </div>
                                <div className="result_img">
                                    <div className="rectangle_result" />
                                </div>
                            </div>

                            {/* Only display the recipe if tags exist */}
                            <div className="result_tags">
                                {recipe.tags && recipe.tags.length > 0 ? (
                                    recipe.tags.map((tag) => (
                                        <Tag key={tag} name={tag} onClick={() => console.log(`Clicked tag: ${tag}`)} />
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