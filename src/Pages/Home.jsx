import React from "react";
import ArrivalCard from "../Components/ArrivalCard";
import Button from "../Components/Button";
import "../css/button.css";
import "../css/home.css";

function Home() {
  return (
    <>
      <section className="hero ">
        <div className="container">
          <div className="hero-row-1">
            <div className="hero-column-1">
              <h1 className="hero-title">Discover Brands</h1>
              <p className="hero-description">
                Discover a collection that blends style and comfort. Browse our
                carefully selected pieces od modern cloathing that follow the
                latest trends while staying true to your unique style.
              </p>
            </div>
            <div className="hero-column-2">
              <img src="images/logo_large.png" alt="logo" />
            </div>
          </div>
          <div className="hero-row-2">
            <img src="images/brand_bershka.png" className="brand"></img>
            <img src="images/brand_hm.png" className="brand"></img>
            <img src="images/brand_zara.png" className="brand"></img>
            <img src="images/brand_koton.png" className="brand"></img>
          </div>
        </div>
      </section>
      <section className="arrivals">
        <div className="container">
          <h2 className="section-title">New Arrivals</h2>
          <div className="arrivals-cards">
            <ArrivalCard
              image="images/category_women.png"
              description="Women category"
              text="Women"
              path="/shop?category=women"
            />
            <ArrivalCard
              image="images/category_kids.png"
              description="Kids category"
              text="Kids"
              path="/shop?category=kids"
            />
            <ArrivalCard
              image="images/category_men.png"
              description="Men category"
              text="Men"
              path="/shop?category=men"
            />
          </div>
        </div>
      </section>
      <section className="action">
        <div className="images">
          <img src="images/banner_couple.png" alt="couple" />
          <img src="images/banner_children.png" alt="children" />
        </div>
        <div className="call-to-action">
          <div className="container call">
            <p className="discount">Enjoy 20% Off This Season's Style</p>
            <Button text={"Show All"} path="/products" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
