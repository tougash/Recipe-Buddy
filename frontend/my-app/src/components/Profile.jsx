import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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
    const [userReviews, setUserReviews] = useState([]);
    const [userRecipes, setUserRecipes] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('jwt');
        if (token) {
            const decoded = jwtDecode(token); 
            setUsername(decoded.username);
            setBio(decoded.bio);
            setUserId(decoded.userId);  // This updates asynchronously!
        }
    }, []);
    
    useEffect(() => {
        if (!userId) return; // Don't run if userId is not set, wait

        const getUserReviews = async () => {
            const token = localStorage.getItem('jwt');
            if (!userId) return;
            try {
                const response = await fetch(`${BACKEND_URL}/reviews/user/${userId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': `${token}`
                    }
                });
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }

                const data = await response.json();

                if (!data.reviews || data.reviews.length === 0) {
                    console.warn("No reviews found.");
                    return;
                }
                
                setUserReviews(data.reviews || []);
            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };

        const getUserRecipes = async () => {
            const token = localStorage.getItem('jwt');
            if (!userId) return;
            try {
                const response = await fetch(`${BACKEND_URL}/recipe_auth/user/${userId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': `${token}`
                    }
                });
        
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
        
                const data = await response.json();
        
                if (!data.recipeIds || data.recipeIds.length === 0) {
                    console.warn("No recipes found for this user.");
                    return;
                }
        
                const recipeDetails = await Promise.all(
                    data.recipeIds.map(async (id) => {
                        const res = await fetch(`${BACKEND_URL}/recipes/${id}`);
                        return res.ok ? res.json() : null;
                    })
                );
            
                setUserRecipes(recipeDetails.filter(recipe => recipe !== null));
            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };        

        getUserReviews();
        getUserRecipes();
        console.log("reviews and recipes got");
    }, [userId]);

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
                        <h2 className="big_number">{userRecipes.length}</h2>
                        <p className="stats_caption">Recipes Posted</p>
                    </div>
                    <div className="stats_half">
                        <h2 className="big_number">{userReviews.length}</h2>
                        <p className="stats_caption">Ratings Given</p>
                    </div>
                </div>
                <a id="edit" className="button" href='/#Settings'>Edit Profile</a>

                <div className='posts_container'>
                    <div className='column'>
                        <h2>Recipes</h2>
                        {userRecipes.length > 0 ? (
                            userRecipes.map((recipe) => (
                                <div key={recipe._id} className="activity_item">
                                    <span><Link to="/ViewRecipe" state={recipe}>{recipe.name}</Link></span>
                                </div>
                            ))
                        ) : (<span>No recipes posted yet.</span>)
                        }
                    </div>

                    <div className="column">
                        <h2>Ratings</h2>
                        {userReviews.length > 0 ? (
                            userReviews.map((review) => (
                                <div key={review._id} className="activity_item">
                                    <p>{review.rating}/5</p>
                                    <span>"{review.comment}"</span> 
                                    <p>on <em>{review.recipeName}</em></p>
                                </div>
                            ))
                        ) : (<span>No comments made yet.</span>)
                        }
                    </div>

                </div>
            </main>
        </>
    )
}

export default Profile;
