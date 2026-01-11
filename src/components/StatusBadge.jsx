export default function StatusBadge({ type, value }) {
  const colors = {
    new: "bg-green-100 text-green-700",
    updated: "bg-blue-100 text-blue-700",
    failed: "bg-red-100 text-red-700",
  };

  return <span className={`px-2 py-1 rounded ${colors[type]}`}>{value}</span>;
}
