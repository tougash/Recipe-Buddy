import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styling/search_screen_style.css';
import { FaSearch } from "react-icons/fa";

import Header from "../components/Header";
import SideBar from "../components/Sidebar";

const Search = () => {
    return (
        <>        
        <SideBar/>
        <Header />
            <div id="main_content">
                <div className="search_container_result">
                    <div className="search_row">
                        <input
                            type="text"
                            placeholder="Chicken noodle soup"
                            className="search_bar"
                        />
                        <a className="search_button" href={`#search`}>
                            <FaSearch />
                        </a>
                    </div>
                    <div className="search_result_tag_container">
                        <button className="tag_select">Gluten-Free ✖</button>
                    </div>
                </div>

                <h3 className='results_title'>Search Results</h3>
                <div className="results_container">
                    <div className="result_card">
                        <div className="result_card_body">
                            <div className="result_card_text">
                                <h4>
                                    <a href="view_recipe_screen.html">Grandma's Chicken Noodle Soup</a>
                                </h4>
                                <p>
                                    By <b>AmyPenguin</b>
                                </p>
                                <p>★★★★★ (511)</p>
                            </div>
                        <div className="result_img">
                            <div className="rectangle_result" />
                        </div>
                    </div>

                    <div className="result_tags">
                        <div className="mini_tag">Gluten-Free</div>
                    </div>
                    </div>
                    <div className="result_card">
                        <div className="result_card_body">
                            <div className="result_card_text">
                                <h4>
                                    <a href="view_recipe_screen.html">Sick Day Soup</a>
                                </h4>
                                <p>
                                    By <b>Benny124</b>
                                </p>
                                <p>★★★★ (29)</p>
                            </div>
                            <div className="result_img">
                                <div className="rectangle_result" />
                            </div>
                        </div>
                        <div className="result_tags">
                            <div className="mini_tag">Gluten-Free</div>
                            <div className="mini_tag">Quick</div>
                        </div>
                    </div>
                    <div className="result_card">
                        <div className="result_card_body">
                            <div className="result_card_text">
                                <h4>
                                    <a href="view_recipe_screen.html">Spicy Chicken Noodle Soup</a>
                                </h4>
                                <p>
                                    By <b>Polly_Foler</b>
                                </p>
                                <p>★★★★ (54)</p>
                            </div>
                            <div className="result_img">
                                <div className="rectangle_result" />
                            </div>
                        </div>
                        <div className="result_tags">
                            <div className="mini_tag">Gluten-Free</div>
                            <div className="mini_tag">Holiday</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Search;
