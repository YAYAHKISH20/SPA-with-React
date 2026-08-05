function SearchBar({ searchTerm, onSearchChange }) {
  function handleChange(event) {
    onSearchChange(event.target.value)
  }

  return (
    <input
      type="text"
      placeholder="Search Projects"
      value={searchTerm}
      onChange={handleChange}
      className="w-full rounded-full border border-gray-300 bg-white px-5 py-2"
    />
  )
}

export default SearchBar
