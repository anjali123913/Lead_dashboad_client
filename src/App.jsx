import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddLead from "./pages/AddLead";
import Home from "./pages/Home";

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));

  return (
    <Router>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/login" element={auth ? <Dashboard /> : <Login setAuth={setAuth} />} />
        <Route path="/register" element={auth ? <Dashboard /> : <Register setAuth={setAuth} />} />
        <Route path="/add-lead" element={auth ? <AddLead /> : <Login setAuth={setAuth} />}/>
        <Route
          path="/"
          element={auth ? <Dashboard /> : <Login setAuth={setAuth} />}
        />
      </Routes>
    </Router>
  );
}
