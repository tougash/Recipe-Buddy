import React, { useState } from 'react';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

function Review({comment, rating, authorUsername}) {

    let stars;
    switch (rating) {
    case 0:
    stars = "";
    break;
    case 1:
    stars = "★";
    break;
    case 2:
    stars = "★★";
    break;
    case 3:
    stars = "★★★";
    break;
    case 4:
    stars = "★★★★";
    break;
    case 5:
    stars = "★★★★★";
    break;

    }
    return (
        <div className="review-container">
        <p>{comment}</p>
        <p>{rating}.0 {stars}</p>
        <p>- {authorUsername}</p>
        </div>
    );
}

export default Review;