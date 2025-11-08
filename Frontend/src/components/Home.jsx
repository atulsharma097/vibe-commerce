import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Products from "./Products";
// import "../App.css";

const Home = ({ addToCart }) => {
  return (
    <div className="home-page">
      {/* HERO IMAGE CAROUSEL */}
      <section className="carousel-section">
        <Carousel
          showThumbs={false}
          autoPlay
          infiniteLoop
          interval={2000}
          showStatus={false}
          transitionTime={1000}
        >
          <div>
            <img
              src="https://images.unsplash.com/photo-1626958390898-162d3577f293?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
              alt="Electronics"
            />
            <p className="legend">Top Deals on Electronics ⚡</p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
              alt="Electronics"
            />
            <p className="legend">Latest Electronics Trends ⚡</p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1658927420987-488ade098001?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
              alt="Electronics"
            />
            <p className="legend">Exclusive Offers on Electronics 🛍️</p>
          </div>
        </Carousel>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <h2 className="text-center text-2xl font-bold my-8">🔥 Featured Products</h2>
        <Products addToCart={addToCart} />
      </section>
    </div>
  );
};

export default Home;
