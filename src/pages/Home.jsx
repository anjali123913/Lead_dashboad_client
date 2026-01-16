import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <h1 className="text-xl font-bold">LeadCRM</h1>
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg bg-white text-indigo-600 font-medium hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg border border-white hover:bg-white hover:text-indigo-600"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
          Simple Lead Management <br /> for Growing Teams
        </h2>

        <p className="max-w-xl text-lg text-indigo-100 mb-8">
          A lightweight CRM dashboard to manage leads, track conversions,
          and analyze performance — built using MERN stack.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/register"
            className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100"
          >
            Get Started Free
          </Link>

          <Link
            to="/login"
            className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-600"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white text-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-6 grid gap-8 md:grid-cols-3">
          <div className="p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-2">📋 Manage Leads</h3>
            <p className="text-sm text-gray-600">
              Add, view, and track leads with status and source details.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-2">📊 Analytics</h3>
            <p className="text-sm text-gray-600">
              Get insights like total leads, converted leads, and lead stages.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-2">🔐 Secure Access</h3>
            <p className="text-sm text-gray-600">
              JWT-based authentication with protected APIs.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-indigo-200 text-sm">
        © {new Date().getFullYear()} LeadCRM · Built for Hiring Assignment
      </footer>
    </div>
  );
}
