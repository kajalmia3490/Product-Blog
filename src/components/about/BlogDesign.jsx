import "./BlogDesign.css";

const BlogDesign = () => {
  return (
    <div className="concepts-container">
      <div className="main-title">Product Review System</div>
      <div className="concept-columns">
        <div className="concept-group">
          <div className="concept-box">1. Product Research</div>
          <div className="concept-box">2. Product Information</div>
        </div>
        <div className="concept-group">
          <div className="concept-box">3. Key Observation</div>
          <div className="concept-box">4. Quality</div>
          <div className="concept-box">5. Visuals</div>
        </div>
        <div className="concept-group">
          <div className="concept-box">6. Rating</div>
          <div className="concept-box">7. Check Price & Be Transparent</div>
        </div>
      </div>
    </div>
  );
};

export default BlogDesign;
