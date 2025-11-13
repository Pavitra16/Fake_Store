import SearchBar from "./SearchBar";

const Navbar = ({ onSearch }) => {
  return (
    <nav className="bg-white shadow-md p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-gray-800">🛒 Web3 Shopping Cart</h1>
      <SearchBar onSearch={onSearch} />
    </nav>
  );
};

export default Navbar;
