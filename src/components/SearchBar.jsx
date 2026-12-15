export default function SearchBar({ searchTerm, onSearch }) {
  return (
    <input
      type="search"
      className="search-input"
      placeholder="Search food by name..."
      aria-label="Search food by name"
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
