// HomePage.jsx
import React, { useEffect, useState } from "react";
import "./Home.css";
import productData from "../../../data/products.json";
import ContentSlider from "./ContentSlider";
import posts from "../../../data/posts.json";

const Home = () => {
  const sideArticles = productData.filter((a) => !a.featured);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sideArticles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [sideArticles.length]);

  return (
    <>
      <div className="homepage">
        <div className="featured-article">
          <div className="featured-image">
            <img
              className="hero-image"
              src={sideArticles[currentIndex].image}
              alt={sideArticles[currentIndex].title}
            />
            <div className="overlay">
              <span className="category">
                {sideArticles[currentIndex].category}
              </span>
              <a
                href={sideArticles[currentIndex].affiliateLink}
                target="_blank"
                className="affiliate-link"
              >
                <h2 className="title">{sideArticles[currentIndex].title}</h2>
              </a>
              <a
                className="affiliate-link details"
                target="_blank"
                href={sideArticles[currentIndex].affiliateLink}
              >
                See Details on Amazon
              </a>
            </div>
          </div>
        </div>

        <div className="side-articles">
          <span className="latest-label">Latest</span>
          <div className="side-article-wrapper">
            {sideArticles.map((article, index) => (
              <div className="side-article" key={index}>
                <img src={article.image} alt={article.title} />
                <div className="text">
                  <span className="category">{article.category}</span>
                  <a
                    className="affiliate-link side-article-link"
                    href={article.affiliateLink}
                    target="_blank"
                  >
                    <h6>{article.title}</h6>
                  </a>
                  <a
                    className="affiliate-link details side-article-details"
                    target="_blank"
                    href={sideArticles[currentIndex].affiliateLink}
                  >
                    See Details on Amazon
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContentSlider
        cards={posts}
      />
    </>
  );
};

export default Home;
