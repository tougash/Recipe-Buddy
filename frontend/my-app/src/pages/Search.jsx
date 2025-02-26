import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

import "../styling/search_screen_style.css";
import Header from "../components/Header";
import SideBar from "../components/Sidebar";
import Tag from "../components/Tag";

const Search = () => {
    const [searchTags, setSearchTags] = useState(["Gluten-Free"]); // Tags selected for search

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
            <SideBar />
            <Header />
            <div id="main_content">
                <div className="search_container_result">
                    <div className="search_row">
                        <input type="text" placeholder="Chicken noodle soup" className="search_bar" />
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
                        <div className="result_card" key={recipe.id}>
                            <div className="result_card_body">
                                <div className="re
                                sult_card_text">
                                    <h4>
                                    <Link to="/ViewRecipe">{recipe.name}</Link>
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

export default Search;