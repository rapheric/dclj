import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function CODashboard() {
  const [checklists, setChecklists] = useState([]);
  const [selectedChecklist, setSelectedChecklist] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get("/checklists/submitted");
      setChecklists(data);
    };
    fetchData();
  }, []);

  const handleReview = async (docId, status, comments) => {
    await axios.put(`/documents/review/${docId}`, { status, comments });
    const { data } = await axios.get("/checklists/submitted");
    setChecklists(data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Credit Operations Dashboard</h2>

      {checklists.length === 0 ? (
        <p>No submitted checklists found.</p>
      ) : (
        checklists.map((cl) => (
          <div key={cl._id} className="border rounded-lg p-4 mb-4 bg-white shadow">
            <h3 className="font-bold text-blue-700 mb-2">
              {cl.productType} - {cl.customerType}
            </h3>
            <p className="text-sm text-gray-500">
              RM: {cl.relationshipManager?.name}
            </p>

            {cl.requiredDocs.map((doc) => (
              <div key={doc._id} className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{doc.name}</span>
                  <span
                    className={`text-sm ${
                      doc.status === "Verified"
                        ? "text-green-600"
                        : doc.status === "Deferred"
                        ? "text-yellow-600"
                        : doc.status === "Waived"
                        ? "text-blue-500"
                        : "text-red-600"
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>

                {doc.filePath && (
                  <a
                    href={`http://localhost:5000/${doc.filePath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline text-sm"
                  >
                    View Document
                  </a>
                )}

                <textarea
                  className="w-full mt-2 border rounded p-2 text-sm"
                  placeholder="Enter review comments..."
                  onChange={(e) => (doc.comments = e.target.value)}
                  defaultValue={doc.comments}
                />

                <div className="flex gap-2 mt-2">
                  {["Verified", "Deferred", "Waived", "Rejected"].map((status) => (
                    <button
                      key={status}
                      className={`px-3 py-1 rounded text-white ${
                        status === "Verified"
                          ? "bg-green-600"
                          : status === "Deferred"
                          ? "bg-yellow-600"
                          : status === "Waived"
                          ? "bg-blue-600"
                          : "bg-red-600"
                      }`}
                      onClick={() => handleReview(doc._id, status, doc.comments)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
