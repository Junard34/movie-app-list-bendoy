export default function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  return (
    <div className="flex gap-2 my-4">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for movies..."
        className="px-4 py-2 border rounded-md w-64"
      />
      <button
        onClick={onSearch}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Search
      </button>
    </div>
  );
}