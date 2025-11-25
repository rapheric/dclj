import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    const { data } = await axios.get("/notifications");
    setNotifications(data);
    setLoading(false);
  };

  const markAsRead = async (id) => {
    await axios.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  // 🔄 Poll every 30 seconds
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>Loading notifications...</p>;

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border mt-6">
      <h2 className="font-bold text-lg mb-2 text-gray-700">Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-gray-500 text-sm">No new notifications</p>
      ) : (
        notifications.map((note) => (
          <div
            key={note._id}
            className={`p-3 rounded mb-2 ${
              note.read ? "bg-gray-100" : "bg-blue-50 border-l-4 border-blue-600"
            }`}
          >
            <p className="text-sm text-gray-800">{note.message}</p>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>{new Date(note.createdAt).toLocaleString()}</span>
              {!note.read && (
                <button
                  onClick={() => markAsRead(note._id)}
                  className="text-blue-600 hover:underline"
                >
                  Mark as read
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
