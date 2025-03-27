import logo from './logo.svg';
import './App.css';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Login from './components/Login';
import Signup from './components/Signup';
import Settings from './components/Settings';
import Profile from './components/Profile';
// import Search from './components/Search';
import Home from './components/Home';
import ViewRecipe from './components/ViewRecipe';
import SavedRecipes from './components/SavedRecipes';
import CreateNewRecipe from "./components/NewRecipe";
import Footer from "./helpers/Footer";
import ProtectedRoute from './helpers/ProtectedRoute';

function App() {
  return (
    <>
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={
              <Home/>
          }/>
          <Route path='/Home' element={
              <Home/>
          }/>
          <Route path='/Login' element={
              <Login/>
          }/>
          <Route path='/Register' element={
              <Signup/>
          }/>
          {/* <Route path='/Search' element={
              <Search/>
          }/> */}
          <Route path='/CreateNewRecipe' element={
            <ProtectedRoute>
              <CreateNewRecipe/>
            </ProtectedRoute>
          }/>
          <Route path='/Profile' element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }/>
          <Route path='/Settings' element={
            <ProtectedRoute>
              <Settings/>
            </ProtectedRoute>
          }/>
          <Route path='/ViewRecipe' element={
            <ViewRecipe/>
          }/>
          <Route path='/SavedRecipes' element={
            <ProtectedRoute>
              <SavedRecipes/>
            </ProtectedRoute>
          }/>
        </Routes>
      </Router>
    </div>
    <Footer/>
    </>
  );
}

export default App;