
import React from "react";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>Dashboard</h2>



        <ul>
          <li>No.of.Student</li>
          <li>Amount Paid</li>
          <li>Amount Pending</li>
          <li>Fully Paid</li>
        </ul>
      </div>

      <div className="main-content">

        <div className="header">


          <div className="header-buttons">

            <button onClick={() => navigate("/useradmin")}>
              User Admin
            </button>

            <button onClick={() => navigate("/management")}>
              Management
            </button>

            <button onClick={() => navigate("/")}>
              Logout
            </button>

            <button onClick={() => navigate("/addstudent")}>Add Student</button>

          </div>
        </div>

        <h1>Admin Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h3>No.of.Student</h3>
            <p>5</p>
            <a href="/">View</a>
          </div>

          <div className="card">
            <h3>Amount Paid</h3>
            <p>3</p>
            <a href="/">View</a>
          </div>

          <div className="card">
            <h3>Amount Pending</h3>
            <p>2</p>
            <a href="/">Open</a>
          </div>

          <div className="card">
            <h3>Fully Paid</h3>
            <p>3</p>
            <a href="/">View</a>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;