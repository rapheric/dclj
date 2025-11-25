import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">
        NCBA Document Checklist System
      </h1>
      <div className="flex gap-4">
        <Link
          to="/login"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Register
        </Link>
      </div>
    </div>
  );
}
