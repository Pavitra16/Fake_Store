import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      value={query}
      onChange={handleChange}
      placeholder="Search products..."
      className="px-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring focus:ring-blue-300"
    />
  );
};

export default SearchBar;
