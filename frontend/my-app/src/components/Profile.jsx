import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { jwtDecode } from 'jwt-decode'; 

import '../styling/profile_screen_style.css';
import defaultProPic from "../assets/person.svg";
import Header from "../helpers/Header";
import SideBar from "../helpers/Sidebar";

const BACKEND_URL = "http://localhost:8080";

const Profile = () => {
    const [username, setUsername] = useState("{username}");
    const [bio, setBio] = useState("{bio}");
    const [userId, setUserId] = useState("{userId}");
    
    useEffect(() => {
        const token = localStorage.getItem('jwt');
        if (token) {
            const decoded = jwtDecode(token); 
            console.log(decoded);
            setUsername(decoded.username);
            setBio(decoded.bio);
            setUserId(decoded.userId);
        }

        const getReviews = async () => {
            try {

                const response = await fetch(`${BACKEND_URL}/reviews/getReviewsByUserId`);
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                console.log("wfeuhweu");
                const reviewData = await response.json();
                const rdata = { ...reviewData || [] };

                // Ensure tags are correctly set from the API response
                console.log("wewfe", reviewData);
            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };
        getReviews();   
    }, []);


    const [postedRecipes, setPostedRecipes] = useState([
        {id: 100, title: "Homemade Pizza", date: "Feb 3, 2025"},
        {id: 101, title: "Spring Rolls To-Go", date: "Oct 25, 2024"},
        {id: 102, title: "Fish Tacos", date: "Aug 1, 2024"}
    ])

    const [postedComments, setPostedComments] = useState([
        {id: 200, text: "This was super easy to make!!", date: "Jan 4, 2025", recipe: "Confetti Cake", rating: 4},
        {id: 201, text: "Love this one", date: "July 19, 2024", recipe: "Five Star Quesadilla", rating: 5}
    ])

    return (
        <>
            <SideBar/>
            <Header />
                <main>
                <img className="profile_photo" src={defaultProPic} />
                <h2 id="username" className="username">{username}</h2>
                <p id="bio" className="bio">{bio}</p>
                <div className="stats_container">
                    <div className="stats_half">
                        <h2 className="big_number">{postedRecipes.length}</h2>
                        <p className="stats_caption">Recipes Posted</p>
                    </div>
                    <div className="stats_half">
                        <h2 className="big_number">{postedComments.length}</h2>
                        <p className="stats_caption">Ratings Given</p>
                    </div>
                </div>
                <a id="edit" className="button" href='/#Settings'>Edit Profile</a>

                <div className='posts_container'>
                    <div className='column'>
                        <h2>Recipes</h2>
                        {postedRecipes.length > 0 ? (
                            postedRecipes.map((recipe) => (
                                <div key={recipe.id} className="activity_item">
                                    <span>{recipe.title}</span>
                                    <p className="date">{recipe.date}</p>
                                </div>
                            ))
                        ) : (<p>No recipes posted yet.</p>)
                        }
                    </div>

                    <div className="column">
                        <h2>Ratings</h2>
                        {postedComments.length > 0 ? (
                            postedComments.map((comment) => (
                                <div key={comment.id} className="activity_item">
                                    <p>{comment.rating}/5</p>
                                    <span>"{comment.text}"</span> 
                                    <p>on <em>{comment.recipe}</em></p>
                                    <span className="date">{comment.date}</span>
                                </div>
                            ))
                        ) : (<p>No comments made yet.</p>)
                        }
                    </div>

                </div>
            </main>
        </>
    )
}

export default Profile;
