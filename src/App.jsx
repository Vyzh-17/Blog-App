import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css'; 

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Post from './pages/Post';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Navbar />  
      
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
