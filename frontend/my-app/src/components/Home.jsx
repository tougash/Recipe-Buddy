import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTags } from "../redux/tagsSlice";
import { useNavigate } from "react-router-dom";

import "../styling/home_screen_style.css";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag";
import AvgReview from "../helpers/AvgReview";

const BACKEND_URL = "http://localhost:8080";

const Home = () => {
    const dispatch = useDispatch();
    const tags = useSelector((state) => state.tags.items);
    const tagsStatus = useSelector((state) => state.tags.status);
    const [feature, setFeature] = useState(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [recipes, setRecipes] = useState([]);

    // Fetch the featured recipe
    useEffect(() => {
        const getFeatured = async () => {
            try {
                let token = localStorage.getItem("jwt");
                const response = await fetch(`${BACKEND_URL}/recipes/2`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `${token}`,
                    },
                });
                if (!response.ok) {
                    throw new Error("Retrieval failed");
                }
                const data = await response.json();
                setFeature(data);
            } catch (error) {
                console.error("Error: something went wrong getting the feature.", error);
            }
        };

        getFeatured();
    }, []);

    // Fetch tags from Redux store
    useEffect(() => {
        if (tagsStatus === "idle") {
            dispatch(fetchTags());
        }
    }, [tagsStatus, dispatch]);

    // Fetch recipes from search
    const fetchRecipes = async (query) => {
        if (!query) return; 
        try {
            const response = await fetch(`${BACKEND_URL}/recipes/search/${encodeURIComponent(query)}`);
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
            setRecipes([]);
        }
    };

    const handleInputChange = (event) => {
        setSearchQuery(event.target.value);

        fetchRecipes(event.target.value);
    };

    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            fetchRecipes(searchQuery);
        }
    };

    return (
        <>
            <SideBar />
            <Header />
            <div id="main_content">
                <h2 className="tagline">Discover recipes today</h2>
                <div className="search_container_home">
                    <div className="search_row">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="search_bar"
                            value={searchQuery}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyPress}
                        />
                    </div>

                    <h4 className="home_subtitle">Or search by tag:</h4>
                    <div className="search_tag_container">
                        {tags.map((tag) => (
                            <Tag key={tag._id} name={tag.name} onClick={() => {fetchRecipes(tag.name); setSearchQuery("");}} />
                        ))}
                    </div>
                </div>

                {/* Display search results below the search bar */}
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
                                        <p>Rating: <AvgReview ratings={recipe.reviews}/></p>
                                    </div>
                                    <div className="result_img">
                                        <div className="rectangle_result" />
                                    </div>
                                </div>

                                {/* Display recipe tags if available */}
                                <div className="result_tags">
                                    {recipe.tags?.length > 0 ? (
                                        recipe.tags.map((tag, index) => (
                                            <Tag key={index} name={tag} onClick={() => {console.log("Tag Clicked")}} />
                                        ))
                                    ) : (
                                        <p>No tags</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="recipes_error">No recipes found</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default Home;