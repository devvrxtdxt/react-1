import "./styles/App.css";
import Left from "./components/Left.js";
// import Right from "./components/Right.js";
// import Category from "./components/Category.js";
import Layout from "./components/Layout.js";
import ImageCarousel from './components/ImageCarousel.js';
// import Axios from 'axios';
// import { useEffect, useState } from "react";
// import { createRoutesFromChildren } from "react-router-dom";

const App = () => {

  // useEffect(() => {
  //   fetchData();
  // },[])

  // const fetchData = () => {
    // Axios.get('https://newsapi.org/v2/top-headlines?country=in&category=sports&apiKey=88da1b91c9ad43aab37fe57f596c91f2').then((ress) => {
    //   console.log(ress)
    // });
    // const ress = ress.data.map((item, i) => {
    // })
  // };


  return (
    <Layout>
      <ImageCarousel />
      <section class="page-info-divider">
        <div class="divider-left"></div>
        <div class="divider-heading-container">
          <h1 class="divider-heading">NEWS</h1>
        </div>
        <div class="divider-right"></div>
      </section>

      {/* <Category /> */}
      {/* <Right /> */}
      <Left />
    </Layout>
  );
};

export default App;
