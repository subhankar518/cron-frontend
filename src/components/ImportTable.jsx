import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const ImportTable = ({ data }) => {
  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr>
          <th>Feed URL</th>
          <th>Date</th>
          <th>Total</th>
          <th>New</th>
          <th>Updated</th>
          <th>Failed</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row._id} className="border-t">
            <td className="p-2 break-all">{row.fileName}</td>
            <td>{new Date(row.timestamp).toLocaleString()}</td>
            <td>{row.totalFetched}</td>
            <td>
              <StatusBadge type="new" value={row.newJobs} />
            </td>
            <td>
              <StatusBadge type="updated" value={row.updatedJobs} />
            </td>
            <td>
              <StatusBadge type="failed" value={row.failedJobs} />
            </td>
            <td>
              <Link to={`/imports/${row._id}`} className="text-blue-600">
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ImportTable;
