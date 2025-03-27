import React, { useState } from 'react';
import { FaArrowLeft, FaBookmark, FaSave, FaSearch, FaShare } from "react-icons/fa";

function AvgReview({ratings}) {
    console.log(ratings);
    var avg=0;

    for (let i=0; i<ratings.length; i++){
        avg+=ratings[i].rating
    }

    if (avg!=0){
        avg=avg/ratings.length;
        avg=avg.toFixed(2);
    }

    let stars;
    switch (parseInt(avg)) {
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
            <>{avg}/5 {stars} ({ratings.length})</>
    );
}

export default AvgReview;