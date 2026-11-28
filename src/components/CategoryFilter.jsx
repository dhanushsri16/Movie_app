const CATEGORIES = [
  { name: "All", id: null },
  { name: "Action", id: 28 },
  { name: "Adventure", id: 12 },
  { name: "Comedy", id: 35 },
  { name: "Drama", id: 18 },
  { name: "Horror", id: 27 },
  { name: "Romance", id: 10749 },
  { name: "Sci-Fi", id: 878 },
  { name: "Thriller", id: 53 },
  { name: "Animation", id: 16 },
];

function CategoryFilter({ selectedCategory, onSelect }) {
  return (
    <div className="category-list" aria-label="Filter movies by genre">
      {CATEGORIES.map((category) => (
        <button
          className={`category-button${selectedCategory === category.id ? " selected" : ""}`}
          type="button"
          key={category.name}
          aria-pressed={selectedCategory === category.id}
          onClick={() => onSelect(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;