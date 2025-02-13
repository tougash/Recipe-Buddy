import React from "react";
import { slide as Menu } from "react-burger-menu";
import '../styling/sidebar_style.css';

import { Link } from 'react-router-dom';

export default props => {
  return (
  
    <Menu {...props}>
      <Link to="/">Home</Link>
      <Link to="/Profile">My Profile</Link>
      <Link to="/SavedRecipes">Saved Recipes</Link>
      <Link to="/CreateNewRecipe">Create New Recipe</Link>
      <Link to="/Settings">Settings</Link>
      <Link to="/Login">Sign Out</Link>
    </Menu>
  );
}