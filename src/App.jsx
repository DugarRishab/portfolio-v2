import { useState } from 'react';
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import './App.css'
import Tag from './components/Tag/Tag'
import Home from './screens/home/Home';

function App() {
  

  return (
		<div className="app">
			<Router>
        <Navbar></Navbar>
        <Home></Home>
			</Router>
		</div>
  );
}

export default App
