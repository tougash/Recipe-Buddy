import logo from './logo.svg';
import './App.css';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Header from "./components/Header";

import Login from './pages/Login';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import NewRecipe from './pages/NewRecipe';
import Search from './pages/Search';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={
              <Login/>
          }/>
          <Route path='/home' element={
            <div>
              <Header/>
              <Home/>
            </div>
          }/>
          <Route path='/search' element={
            <div>
              <Header/>
              <Search/>
            </div>
          }/>
          <Route path='/login' element={
            <Login/>
          }/>
          <Route path='/profile' element={
            <div>
              <Header/>
              <Profile/>
            </div>
          }/>
          <Route path='/settings' element={
            <div>
              <Header/>
              <Settings/>
            </div>
          }/>
          <Route path='/new-recipe' element={
            <div>
              <Header/>
              <NewRecipe/>
            </div>
          }/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
