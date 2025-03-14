import React from "react";
import { slide as Menu } from "react-burger-menu";
import '../styling/sidebar_style.css';
import { Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; 

export default props => {
  const token = localStorage.getItem("jwt");
  const isAuthenticated = !!token;

  let username = "";

  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      username = decodedToken.username || decodedToken.name || "User"; // Adjust based on your token structure
    } catch (error) {
      console.error("Invalid Token:", error);
    }
  }

  return (
    <Menu {...props} width={"190px"} id="page-wrap">
      {isAuthenticated && (
          <p className="greeting">Hello, {username}!</p>
      )}

      <Link to="/Home">Home</Link>
      {isAuthenticated ? (
        <Link to="/Profile">My Profile</Link>
      ) : (
        <></>
      )}
      {isAuthenticated ? (
        <Link to="/SavedRecipes">Saved Recipes</Link>
      ) : (
        <></>
      )}
      {isAuthenticated ? (
        <Link to="/CreateNewRecipe">Create New Recipe</Link>
      ) : (
        <></>
      )}
      {isAuthenticated ? (
        <Link to="/Settings">Settings</Link>
      ) : (
        <></>
      )}
      {isAuthenticated ? (
        <Link to="/" onClick={() => localStorage.removeItem("jwt")} className="auth_item">Log Out</Link>
      ) : (
        <Link to="/Login" className="auth_item">Log in</Link>
      )}
    </Menu>
  );
}
