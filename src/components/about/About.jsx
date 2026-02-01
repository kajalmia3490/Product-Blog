// src/components/About.js
import React from "react";
import "./About.css";
import aboutImage from "../images/about-image-1.avif";
import visionImage from "../images/vision.avif";
import missionImg from "../images/mission.avif";
import BlogDesign from "./BlogDesign";

const About = () => {
  return (
    <section className="about-bg">
      <div className="about-container">
        <div className="about-left">
          <img
            src={aboutImage}
            alt="About illustration"
            className="about-image"
          />
        </div>
        <div className="about-right">
          <h2>About</h2>
          <p>
            Welcome! This is <strong>Twinkle Reviewer</strong>, a passionate
            writer and{" "}
            <a
              href="https://www.amazon.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Amazon
            </a>{" "}
            product enthusiast. This blog is where I share insights, tutorials,
            and thoughts on products and creative life experiences.
          </p>
          <p>
            My goal is to build a helpful resource for curious minds and digital
            buyers. Whether you're just getting started or already deep into
            your journey, there's always something new to explore.
          </p>
        </div>
      </div>

      {/* Vision Section */}
      <div className="about-contact">
        <div className="vision">
          <div className="vision-text">
            <h2 className="vision-title">Our Vision</h2>
            <h4>Shop Smartly on Amazon</h4>
            <p>
              Shopping on Amazon can feel like diving into a sea of endless
              options. With thousands of products and reviews, it’s hard to know
              what’s worth buying. That’s why we started this blog.
            </p>
            <div>
              <h4>Why This Blog Exists</h4>
              <p>
                We’ve all been there—buying something online that looks great in
                photos, only to be disappointed. We created this space to offer
                honest insights, clear comparisons, and helpful recommendations.
              </p>
            </div>
            <div>
              <h4>What You Can Expect</h4>
              <p>
                We break down the good, bad, and everything in between—so you
                don’t waste hours reading countless reviews.
              </p>
            </div>
          </div>
          <img src={visionImage} alt="Vision illustration" />
        </div>

        {/* Mission Section */}
        <div className="mission">
          <div className="mission-image">
            <h2 className="mission-title">Our Mission</h2>
            <img src={missionImg} alt="Mission illustration" />
          </div>
          <div className="mission-text">
            <p className="mission-highlight">
              To help everyday shoppers make smarter, more confident buying
              decisions on Amazon through honest reviews, real-world insights,
              and practical comparisons.
            </p>
            <div>
              <h4 className="description-title">Guidance Over Selling</h4>
              <p className="description">
                We're not here to push products—we're here to guide. Whether
                you're looking for kitchen tools, home essentials, or gift
                ideas, we offer the kind of honest advice we'd give a friend.
              </p>
            </div>
            <div>
              <h4 className="description-title">Research. Compare. Choose.</h4>
              <p className="description">
                We analyze specs, reviews, pros and cons, and pricing—so you
                don’t have to. Find the right product for your needs, budget,
                and lifestyle.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BlogDesign />
    </section>
  );
};

export default About;
