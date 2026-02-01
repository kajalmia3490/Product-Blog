import { useRef, useEffect, useState } from "react";
import "./ContentSlider.css";
import {
  FaBullseye,
  FaFacebook,
  FaLink,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import { IoIosShareAlt } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContentSlider = ({ cards }) => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [share, setShare] = useState({});
  const [activeShare, setActiveShare] = useState(null);

  const toggleShare = (index) => {
    setActiveShare((prev) => (prev === index ? null : index));
  };

  const copiedLink = async (i, link) => {
    try {
      if (share[i] === "Close") {
        // Toggle back to 'Share'
        setShare((prev) => ({ ...prev, [i]: "Share" }));
      } else {
        // Copy the link and toggle to 'Close'
        await navigator.clipboard.writeText(link);
        toast.success("Link Copied!");
        setShare((prev) => ({ ...prev, [i]: "Close" }));
      }
    } catch (err) {
      toast.error("Failed to copy!");
      console.error(err);
    }
  };

  useEffect(() => {
    const scroll = () => {
      const container = scrollRef.current;
      if (container && !isHovered) {
        container.scrollLeft += 1;
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
    };

    const interval = setInterval(scroll, 20);
    return () => clearInterval(interval);
  }, [isHovered]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft -= 300;
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += 300;
    }
  };

  const duplicatedCards = [...cards, ...cards];

  return (
    <section className="stock-market-section">
      <div className="header-row">
        <h2>Recent Posts</h2>
        <a href="/blog" className="view-all">
          View All →
        </a>
      </div>

      <div
        className="slider-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          className="slider-btn left"
          onClick={scrollLeft}
          aria-label="Scroll left"
        >
          ←
        </button>

        <div className="slider" ref={scrollRef}>
          {duplicatedCards.map((card, i) => (
            <div className="article-card" key={i}>
              <FaBullseye className="hover-icon" />
              {card.image && (
                <div className="respondImg">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="post-image"
                  />
                </div>
              )}
              <p className="post-text">{card.title}</p>
              <div className="post-description">{card.description}...</div>

              <div className="card-footer">
                <button className="card-btn">
                  <a href="http://www.amazon.com" target="_blank" className="card-amazon-link">
                    Get it on Amazon
                  </a>
                </button>
                <button className="card-btn">
                  <a className="card-details-link" href="#" target="_blank">
                    See Details
                  </a>
                </button>
                <div className="share-dropdown">
                  <button
                    className="card-btn share-btn"
                    onClick={() => {
                      toggleShare(i);
                      copiedLink(i, i.link); 
                    }}
                  >
                    <label htmlFor="share" style={{ cursor: "pointer" }}>
                      {share[i] || "Share"}
                    </label>
                    <IoIosShareAlt id="share" />
                  </button>

                  {activeShare === i && (
                    <div className="share-options">
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=https://your-site.com/post/${i}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaFacebook className="fb" />
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?url=https://your-site.com/post/${i}&text=${encodeURIComponent(
                          card.title
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaTwitter className="twitt" />
                      </a>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          card.title
                        )}%20https://your-site.com/post/${i}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaWhatsapp className="wa" />
                      </a>
                      <button
                        onClick={() => copiedLink(i, card.affiliateLink)}
                        className="copy-link-btn"
                      >
                        <FaLink className="link-icon" />
                      </button>
                    </div>
                  )}
                  <ToastContainer
                    position="bottom-center"
                    autoClose={1000}
                    hideProgressBar
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          className="slider-btn right"
          onClick={scrollRight}
          aria-label="Scroll right"
        >
          →
        </button>
      </div>
    </section>
  );
};

export default ContentSlider;
