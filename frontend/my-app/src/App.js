import logo from './logo.svg';
import './App.css';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Header from "./components/Header";

import Login from './pages/Login';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Home from './pages/Home';
import ViewRecipe from './pages/ViewRecipe';
import SavedRecipes from './pages/SavedRecipes';
import ProtectedRoute from './components/ProtectedRoute';
import SideBar from "./components/Sidebar"
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={
              <Home/>
          }/>
          <Route path='/Search' element={
              <Search/>
          }/>
          <Route path='/Login' element={
            <Login/>
          }/>
          <Route path='/Profile' element={
            <Profile/>
          }/>
          <Route path='/Settings' element={
            <Settings/>
          }/>
          <Route path='/ViewRecipe' element={
            <ViewRecipe/>
          }/>
          <Route path='/SavedRecipes' element={
            <SavedRecipes/>
          }/>
        </Routes>
      </Router>
  

    </div>
  );
}

export default App;
