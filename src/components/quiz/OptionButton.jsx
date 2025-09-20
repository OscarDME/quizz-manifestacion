export function OptionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-100 hover:bg-gray-200 border rounded-lg px-4 py-3 text-left flex justify-between items-center"
    >
      {label}
      <span className="text-gray-400">›</span>
    </button>
  )
}
