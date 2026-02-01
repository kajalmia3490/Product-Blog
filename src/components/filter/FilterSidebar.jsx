import "./FilterSidebar.css";

const FilterSidebar = ({
  categories,
  selectedCategories,
  setSelectedCategories,
}) => {
  const handleCheckboxChange = (category) => {
    let updatedCategories = [...selectedCategories];

    if (updatedCategories.includes(category)) {
      updatedCategories = updatedCategories.filter((c) => c !== category);
    } else {
      updatedCategories.push(category);
    }

    setSelectedCategories(updatedCategories);
  };

  return (
    <aside className="sidebar">
      {categories.map((cat, index) => (
        <label key={index} className="category-option">
          <input
            type="checkbox"
            checked={selectedCategories.includes(cat)}
            onChange={() => handleCheckboxChange(cat)}
          />
          {cat}
        </label>
      ))}
    </aside>
  );
};

export default FilterSidebar;
