import React from "react";
import { slide as Menu } from "react-burger-menu";
import '../styling/sidebar_style.css';
import { Link } from 'react-router-dom';

export default props => {
  const token = localStorage.getItem("jwt");
  const isAuthenticated = !!token;

  return (
    <Menu {...props}>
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
        <Link to="/" onClick={() => localStorage.removeItem("jwt")}>Sign Out</Link>
      ) : (
        <Link to="/Login">Login</Link>
      )}
    </Menu>
  );
}
