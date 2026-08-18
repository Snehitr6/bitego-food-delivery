function CategoryCard({ category, onClick }) {
  const handleClick = () => {
    if (onClick) {
      onClick(category);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group w-[94px] shrink-0 text-center"
    >
      {/* IMAGE */}
      <div className="mx-auto flex h-[94px] w-[94px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      {/* NAME */}
      <p className="mt-2 truncate text-xs font-extrabold text-neutral-700">
        {category.name}
      </p>
    </button>
  );
}

export default CategoryCard;