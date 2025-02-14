import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styling/home_screen_style.css';
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';

import Header from "../components/Header";
import Footer from "../components/Footer";
import SideBar from "../components/Sidebar";

const Home = () => {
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
                    <div className="search_tag_container">
                        <button className="tag_select">Breakfast</button>
                        <button className="tag_select">Vegan</button>
                        <button className="tag_select">Gluten-Free</button>
                        <button className="tag_select">Low Calorie</button>
                        <button className="tag_select">Holiday</button>
                        <button className="tag_select">Dessert</button>
                        <button className="tag_select">Dairy-Free</button>
                        <button className="tag_select">Quick To Make</button>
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
            <Footer/>
        </>
    )
}

export default Home;
