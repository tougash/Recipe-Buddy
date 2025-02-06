/* Set the width of the side navigation to 250px */
function openNav() {
    document.getElementById("menu-side-nav").style.width = "250px";
}
  
  /* Set the width of the side navigation to 0 */
  function closeNav() {
    document.getElementById("menu-side-nav").style.width = "0";
}


document.getElementById("submit").addEventListener("click", function () {
  const comments = document.getElementById("review-comment").value;
  const rating = document.getElementById("review-rating").value;

  const reviewData = {
      reviewId: Math.floor(Math.random() * 10000),
      recipeId: 1298209,
      usernameId: "jillmadge",
      comment: comments,
      rating: rating,
  };

  console.log(reviewData);

  document.getElementById("review-comment").value = "";
  document.getElementById("review-rating").value = 0;

});

document.getElementById("save-recipe-button").addEventListener("click", function () {

  const savedRecipeData = {
      recipeId: "1298209",
      author: "JohnDoe",
      usernameId: "jillmadge",
  };

  console.log(savedRecipeData);

});


