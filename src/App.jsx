import { useState } from 'react'
import Navbar from './component/Navbar'
import './App.css'
import ImageSlider from "./component/ImageSlider";
import Categories from './component/category';

function App() {
  

  return (
    <>
        <Navbar />
        <ImageSlider />
        <br></br>
        <Categories/>
    </>
  )
}

export default App
