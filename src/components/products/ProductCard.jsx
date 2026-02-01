import "./ProductCard.css";

const ProductCard = ({ product }) => {
  if (!product) return null;

  const getFirst100Words = (text) => {
    const words = text.split(" ");
    return words.length <= 100 ? text : words.slice(0, 100).join(" ") + "...";
  };

  const isLongDescription =
    product.description && product.description.split(" ").length > 100;

  return (
    <div className="card-section">
      <div className="card">
        <div className="card-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="card-content">
          <h4>{product.title}</h4>

          {product.description && (
            <p>
              {getFirst100Words(product.description)}
              {isLongDescription && (
                <a
                  href={product.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-more"
                >
                  Read more...
                </a>
              )}
            </p>
          )}

          <a
            href={product.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-button"
          >
            Get it on Amazon
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
