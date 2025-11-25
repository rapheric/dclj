// import { useEffect, useState } from "react";
// import axios from "../../api/axios";

// export default function RMChecklist() {
//   const [checklists, setChecklists] = useState([]);

//   useEffect(() => {
//     const fetchChecklists = async () => {
//       const { data } = await axios.get("/checklists/my");
//       setChecklists(data);
//     };
//     fetchChecklists();
//   }, []);

//   const handleUpload = async (docId, file) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     await axios.post(`/documents/upload/${docId}`, formData);
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-semibold mb-4">My Checklists</h2>
//       {checklists.map((cl) => (
//         <div key={cl._id} className="border rounded-lg p-4 mb-4 shadow">
//           <h3 className="font-bold">{cl.productType} - {cl.customerType}</h3>
//           {cl.requiredDocs.map((doc) => (
//             <div key={doc._id} className="flex justify-between items-center mt-2">
//               <span>{doc.name}</span>
//               <span className={`text-sm ${doc.status === "Verified" ? "text-green-600" : "text-yellow-600"}`}>{doc.status}</span>
//               <input type="file" onChange={(e) => handleUpload(doc._id, e.target.files[0])} />
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
//   );
// }
import Notifications from "./Notifications";

export default function RMChecklist() {
  // ...existing RMChecklist code...

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">My Checklists</h2>
      {checklists.map((cl) => (
        <div key={cl._id} className="border rounded-lg p-4 mb-4 shadow">
          <h3 className="font-bold">{cl.productType} - {cl.customerType}</h3>
          {cl.requiredDocs.map((doc) => (
            <div key={doc._id} className="flex justify-between items-center mt-2">
              <span>{doc.name}</span>
              <span className={`text-sm ${doc.status === "Verified" ? "text-green-600" : "text-yellow-600"}`}>
                {doc.status}
              </span>
              <input type="file" onChange={(e) => handleUpload(doc._id, e.target.files[0])} />
            </div>
          ))}
        </div>
      ))}

      {/* 🔔 Notifications Section */}
      <Notifications />
    </div>
  );
}
