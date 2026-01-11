import { useState } from "react";
import { useImports } from "../hooks/useImports.js";
import ImportTable from "../components/ImportTable.jsx";
import Pagination from "../components/Pagination.jsx";

export default function ImportHistory() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading } = useImports(page, limit);

  console.log(data);

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <h1 className="text-2xl font-semibold mb-4">Import History</h1>
      <ImportTable data={data.data} />
      <Pagination
        page={page}
        total={data.meta.total}
        limit={limit}
        onPageChange={setPage}
      />
    </>
  );
}
