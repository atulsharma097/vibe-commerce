import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Zap, ShoppingBag, Flame } from "lucide-react";
import Products from "./Products";
// import "../App.css";

const Home = ({ addToCart }) => {
  return (
    <div className="home-page">
      {/* HERO IMAGE CAROUSEL */}
      <section className="carousel-section max-w-7xl mx-auto mt-6 px-4 md:px-8">
        <div className="rounded-2xl overflow-hidden shadow-2xl transition-shadow duration-500 hover:shadow-3xl border border-gray-100">
          <Carousel
            showThumbs={false}
            autoPlay
            infiniteLoop
            interval={3000}
            showStatus={false}
            transitionTime={1000}
          >
            <div>
              <img
                src="https://images.unsplash.com/photo-1626958390898-162d3577f293?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                alt="Electronics"
                className="object-cover h-[400px] md:h-[500px]"
              />
              <p className="legend bg-gradient-to-t from-black/80 to-transparent text-white font-semibold text-lg py-4 flex justify-center items-center gap-2">
                Top Deals on Electronics <Zap className="w-5 h-5 text-yellow-400" />
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                alt="Electronics"
                className="object-cover h-[400px] md:h-[500px]"
              />
              <p className="legend bg-gradient-to-t from-black/80 to-transparent text-white font-semibold text-lg py-4 flex justify-center items-center gap-2">
                Latest Electronics Trends <Zap className="w-5 h-5 text-yellow-400" />
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1658927420987-488ade098001?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                alt="Electronics"
                className="object-cover h-[400px] md:h-[500px]"
              />
              <p className="legend bg-gradient-to-t from-black/80 to-transparent text-white font-semibold text-lg py-4 flex justify-center items-center gap-2">
                Exclusive Offers on Electronics <ShoppingBag className="w-5 h-5 text-pink-400" />
              </p>
            </div>
          </Carousel>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section py-12">
        <div className="flex flex-col items-center justify-center mb-2">
          <h2 className="text-center text-4xl font-extrabold text-white relative flex items-center gap-3">
            <Flame className="w-10 h-10 text-orange-500" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
              Featured Products
            </span>
          </h2>
          <div className="h-1 w-24 bg-blue-500 rounded-full mt-2"></div>
        </div>
        <Products addToCart={addToCart} />
      </section>
    </div>
  );
};

export default Home;
