import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styling/home_screen_style.css';
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';

import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";
import Tag from "../helpers/Tag"

const BACKEND_URL = "http://localhost:8080";

const Home = () => {
    const [feature, setFeature] = useState(null);
    const [allTags, setAllTags] = useState([]);
    
    // Fetch the featured recipe only once when the component is loaded
    useEffect(() => {
        const getFeatured = async () => {
            try {
                let token = localStorage.getItem('jwt');

                const response = await fetch(`${BACKEND_URL}/recipes/2`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `${token}`
                    },
                });
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                setFeature(data);
            } catch (error) {
                console.error('Error: something went wrong getting the feature.', error);
            }
        };

        const getAllTags = async () => {
            try {
                let token = localStorage.getItem('jwt');

                const response = await fetch(`${BACKEND_URL}/tags/all`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `${token}`
                    },
                });
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                setAllTags(data);
            } catch (error) {
                console.error('Error: something went wrong getting tags.', error);
            }
        };

        getFeatured();
        getAllTags();
    }, []);

    const [selectedTag, setSelectedTag] = useState(null); // Store the selected tag

    const handleTagClick = (tag) => {
        setSelectedTag(tag); // Store the clicked tag
    };

    return (
        <>
        <SideBar/>
        <Header />
            <div id="main_content">
                <h2 className="tagline">Discover recipes today</h2>
                <div className='search_container_home'>
                    <div className="search_row">
                        <input type="text" placeholder="Search..." className="search_bar" />
                        <Link to="/Search">
                        
                        <div className="search_button" >
                            <FaSearch />
                        </div>
                        </Link>

                    </div>
                    
                    <h4 className='home_subtitle'>Or search by tag:</h4>
                    <div className="search_tag_container">
                        {allTags.map((tag) => (
                            <Tag key={tag._id} name={tag.name} onClick={handleTagClick} />
                        ))}
                    </div>

                </div>
                <h2>Our Pick</h2>
                <div className="featured">
                    <div className="featured_card">
                        <div className="feature_img">
                            <div id="feature_rectangle" />
                        </div>
                        {/* Only display the recipe if data exists */}
                        {feature ? (
                            <>
                                <h3>{feature.name}</h3>
                                <p>Rating</p>
                                <p>{feature.description}</p>
                            </>
                        ) : (
                            <p>Loading...</p> // Show a loading message while fetching
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home;
