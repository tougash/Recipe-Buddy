import logo from './logo.svg';
import './App.css';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Home from './pages/Home';
import ViewRecipe from './pages/ViewRecipe';
import SavedRecipes from './pages/SavedRecipes';
import CreateNewRecipe from "./pages/NewRecipe";
import Footer from "./components/Footer";
import ProtectedRoute from './components/ProtectedRoute';
function App() {
  return (
    <>
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={
              <Login/>
          }/>
          <Route path='/Register' element={
              <Signup/>
          }/>
          <Route path='/Search' element={
              <Search/>
          }/>
          <Route path='/Home' element={
              <Home/>
          }/>
          <Route path='/CreateNewRecipe' element={
            <CreateNewRecipe/>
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
    <Footer/>
    </>
  );
}

export default App;