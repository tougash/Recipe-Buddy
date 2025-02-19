import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styling/home_screen_style.css';
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';

import Header from "../components/Header";
import Footer from "../components/Footer";
import SideBar from "../components/Sidebar";
import Tag from "../components/Tag"

const Home = () => {
    const allTags = [
        "Breakfast", "Vegan", "Gluten-Free", "Low Calorie",
        "Holiday", "Dessert", "Dairy-Free", "Quick To Make"
    ];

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
                            <Tag key={tag} name={tag} onClick={handleTagClick} />
                        ))}
                    </div>

                </div>
                <h2>Our Pick</h2>
                <div className="featured">
                    <div className="featured_card">
                        <div className="feature_img">
                            <div id="feature_rectangle" />
                        </div>
                        <h3>Skillet Chicken Pasta</h3>
                        <p>★★★★ (54)</p>
                        <p>
                            Description text goes here containing a few sentences about the
                            dish.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home;
