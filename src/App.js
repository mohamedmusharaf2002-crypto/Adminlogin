import logo from './logo.svg';
import './App.css';

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import AdminLogin from "./AdminLogin";
import Dashboard from "./Dashboard";
import AddStudent from "./AddStudent";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">

        <Link to="/">Admin Login</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/addstudent">Add Student</Link>

      </div>

      <Routes>
        <Route path="/" element={<AdminLogin />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/addstudent" element={<AddStudent />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;