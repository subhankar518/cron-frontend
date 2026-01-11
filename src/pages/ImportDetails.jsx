import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ImportDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/imports/${id}`).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p>Loading...</p>;

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Failed Jobs</h2>
      {data.failedJobs.length === 0 ? (
        <p>No failures 🎉</p>
      ) : (
        data.failedJobs.map((f, i) => (
          <div key={i} className="bg-red-100 p-2 mb-2 rounded">
            {f.reason}
          </div>
        ))
      )}
    </>
  );
}
