import React, { useState } from "react";
import "./Blog.css";
import productImages from "../../../data/blogImages.json";

const Blog = () => {
  // Track current image index for each product card
  const [currentIndexes, setCurrentIndexes] = useState(
    productImages.map(() => 0)
  );

  const handlePrev = (productIndex, totalImages) => {
    setCurrentIndexes((prevIndexes) => {
      const newIndexes = [...prevIndexes];
      newIndexes[productIndex] =
        (prevIndexes[productIndex] - 1 + totalImages) % totalImages;
      return newIndexes;
    });
  };

  const handleNext = (productIndex, totalImages) => {
    setCurrentIndexes((prevIndexes) => {
      const newIndexes = [...prevIndexes];
      newIndexes[productIndex] = (prevIndexes[productIndex] + 1) % totalImages;
      return newIndexes;
    });
  };

  return (
    <div className="blog-container">
      <div className="blog-tags">
        <a href="#">#blender</a>
        <a href="#">#oven</a>
        <a href="#">#others</a>
      </div>

      {productImages.map((images, index) => {
        const imgArray = Object.values(images.img);
        const currentIndex = currentIndexes[index];

        return (
          <div className="blog-product-card" key={index}>
            <div className="blog-product-images">
              <button
                className="nav-button left"
                onClick={() => handlePrev(index, imgArray.length)}
              >
                &#10094;
              </button>

              <img
                className="blog-product-image"
                src={imgArray[currentIndex]}
                alt={images.title}
              />

              <button
                className="nav-button right"
                onClick={() => handleNext(index, imgArray.length)}
              >
                &#10095;
              </button>
            </div>

            <div className="blog-description">
              <h3 className="blog-product-title">{images.title}</h3>
              <p className="stock-status">In-Stock</p>
              <p>{images.desc}</p>
              <p>{images.subDesc || ""}</p>
              <a
                href={images.affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="blog-product-btn">Get it on Amazon</button>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Blog;
