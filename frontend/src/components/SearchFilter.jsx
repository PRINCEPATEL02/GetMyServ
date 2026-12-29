export default function SearchFilter({ search, category, categories, onSearchChange, onCategoryChange, onClear }) {
  return (
    <div className="filters">
      <label>
        Search
        <input type="search" value={search} placeholder="Name, category or city"
          onChange={(event) => onSearchChange(event.target.value)} />
      </label>
      <label>
        Category
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <button type="button" onClick={onClear} disabled={!search && !category}>Clear filters</button>
    </div>
  );
}
