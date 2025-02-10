import logo from './logo.svg';
import './App.css';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Header from "./components/Header";

import Login from './pages/Login';
import Search from './pages/Search';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="App">
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={
              <Home/>
          }/>
          <Route path='/search' element={
              <Search/>
          }/>
          <Route path='/login' element={
            <Login/>
          }/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
