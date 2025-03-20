import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; 

import '../styling/view_recipe_screen_style.css';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

import Header from "../helpers/Header";
import Tag from "../helpers/Tag";
import SideBar from "../helpers/Sidebar";
import SaveShareButtons from "../helpers/SaveShareButtons";
import RecipeInformation from "../helpers/RecipeInformation";
import IngredientsList from "../helpers/IngredientsList";
import InstructionsList from "../helpers/InstructionsList";
import Rating from "../helpers/ReviewRating";

import Review from "../helpers/Review";
import { useNavigate, Link, useLocation} from 'react-router-dom';
import { useRef } from 'react';

const BACKEND_URL = "http://localhost:8080";

const ViewRecipe = () => {
    let navigate = useNavigate();
    const [count, setCount] = useState(0);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [review_components, update_review_components] = useState([]);
    const [username, setUsername] = useState("{username}");
    const [userId, setUserId] = useState("");

    const [reviewList, setReviewList] = useState([]);
    const location = useLocation();
    const data = location.state || { name: "Placeholder", author: "User", tags: [] };
    const increment = () => setCount(count + 1);
    const [recipeId, setRecipeId] = useState(data._id);

    useEffect(() => {
        const token = localStorage.getItem('jwt');
        if (token) {
            const decoded = jwtDecode(token); 
            setUsername(decoded.username);
            setUserId(decoded.userId);
        }

        const getReviews = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/reviews/7`);
                if (!response.ok) {
                    throw new Error('Retrieval failed');
                }
                const data = await response.json();
                
                // Ensure tags are correctly set from the API response
                setReviewList([data]);
                console.log("efewijfweoif" , reviewList);

            } catch (error) {
                console.error('Error: something went wrong.', error);
            }
        };
        getReviews();
    }, []);
    

    const [recipeName, setRecipeName] = useState(data.name);
    const [author, setAuthor] = useState(data.authorDetails.username);
    const [description, setDescription] = useState(data.description);
    const [tags, setTags] = useState(data.tags);
    const [info, setInfo] = useState({prepTime: data.prepTime, cookTime: data.cookTime, totalServings: data.serves });
    const [ingredients, setIngredients] = useState(data.ingredients);
    const [instructions, setInstructions] = useState([]);

    console.log(data);


    if (instructions.length != data.instructions.length){
        for (let i = 0; i < data.instructions.length; i++) {
            //console.log(data.instructions[i])
            instructions.push({id:i, step: data.instructions[i]})
        }
    }
    const handleNavBackClick = async (event) => {
        event.preventDefault();
        navigate(-1);
    }

    const savedEntry = {userId: userId, recipeId: data._id};

    const saveRecipe = async () => { 
        try {
            let token = localStorage.getItem('jwt');
            const response = await fetch(`${BACKEND_URL}/recipe_auth/save`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `${token}`
                },
                body: JSON.stringify(savedEntry),
            });
    
            const data = await response.json();
    
            if (response.ok) {
                alert("Recipe saved successfully!");
            } else {
                alert(data.message || "Error saving recipe.");
            }
        } catch (error) {
            console.error("Error saving recipe:", error);
            alert("Something went wrong. Try again.");
        }
    };

    async function submitReview(ev){
        update_review_components(review_components.concat(<Review comment={comment} rating={rating} author={username}/>));

        ev.preventDefault();
        await fetch (`${BACKEND_URL}/reviews/addReview`, {
            method: 'POST',
            body: JSON.stringify({rating, comment, userId, recipeId}),
            headers: {'Content-Type':'application/json'},
        })
    }

  return (
    <>
        <SideBar/>
        <Header />
        <main>
        <div className="top-container">
            <div>
            <FaArrowLeft id="icon" onClick={handleNavBackClick}/>
            </div>

            <div className="flex-container">
                {tags.map((tag) => (
                    <Tag key={tag} name={tag} />
                ))}
            </div>
        </div>
        
        <div id="hook-section">
        <h1>{recipeName}</h1>
        <p>By {author}</p>
        <SaveShareButtons userId={userId} recipeId={data._id} onSave={saveRecipe}/>
        <div className="image-container"></div>
        <p className="view_r_description">{description}</p>


        </div>
        <RecipeInformation info={info}/>

        <IngredientsList ingredients={ingredients}/>
        <InstructionsList instructions={instructions}/>
    

        <div id="review-section">
                <h3 className="view_sec_title">Reviews </h3>
            <div className="reviews-container">
                {review_components}
                {reviewList}
            </div>

            <form>
                <h3>Write A Review</h3>
                <textarea rows="3" id="review-comment" placeholder="Write a comment..." value={comment} onChange={(event) => {setComment(event.target.value);}} ></textarea>
                <Rating rating={rating} setRating={setRating} />

            </form>
            <button id="review-submit-button" onClick={submitReview}>Submit</button>

        </div>
        </main>
    </>
  );
};

export default ViewRecipe;
