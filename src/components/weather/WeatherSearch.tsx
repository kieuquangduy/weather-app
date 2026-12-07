
interface WeatherSearchProps {
  location: string;
  onLocationChange: (location: string) => void;
  onSearch: (location: string) => void;
  loading: boolean;
}

export default function WeatherSearch({
  location,
  onLocationChange,
  onSearch,
  loading,
}: WeatherSearchProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSearch(location);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="text"
        value={location}
        onChange={(event) =>
          onLocationChange(event.target.value)
        }
        placeholder="Enter a city, e.g. Hanoi"
        disabled={loading}
        className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
      />

      <button
        type="submit"
        disabled={loading || !location.trim()}
        className="rounded-xl bg-blue-600 px-6 py-3 font-medium hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
