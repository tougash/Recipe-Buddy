import React from "react";
import { slide as Menu } from "react-burger-menu";
import '../styling/sidebar_style.css';
import { Link } from 'react-router-dom';

export default props => {
  const token = localStorage.getItem("jwt");
  const isAuthenticated = !!token;

  return (
    <Menu {...props} width={"180px"} id="page-wrap">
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
