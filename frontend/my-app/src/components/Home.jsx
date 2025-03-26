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

const BACKEND_URL = "http://localhost:8080";

const Home = () => {
    const dispatch = useDispatch();
    const tags = useSelector((state) => state.tags.items);
    const tagsStatus = useSelector((state) => state.tags.status);
    const [feature, setFeature] = useState(null);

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

    const [selectedTag, setSelectedTag] = useState(null);

    const handleTagClick = (tag) => {
        setSelectedTag(tag);
    };

    return (
        <>
            <SideBar />
            <Header />
            <div id="main_content">
                <h2 className="tagline">Discover recipes today</h2>
                <div className="search_container_home">
                    <div className="search_row">
                        <input type="text" placeholder="Search..." className="search_bar" />
                        <Link to="/Search">
                            <div className="search_button">
                                <FaSearch />
                            </div>
                        </Link>
                    </div>

                    <h4 className="home_subtitle">Or search by tag:</h4>
                    <div className="search_tag_container">
                        {tags.map((tag) => (
                            <Tag key={tag._id} name={tag.name} onClick={handleTagClick} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;