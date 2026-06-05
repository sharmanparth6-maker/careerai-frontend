function SearchBar({ search, setSearch,scrollToJobs }) {

  return (

    <div className="max-w-3xl mx-auto mt-16 flex flex-col sm:flex-row gap-4">

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-6 py-5 text-lg outline-none focus:border-blue-500"
      />

      <button onClick={scrollToJobs}  className="px-8 py-5 bg-blue-600 hover:bg-blue-700 rounded-2xl text-lg font-semibold transition">
        Search
      </button>

    </div>

  )
}

export default SearchBar