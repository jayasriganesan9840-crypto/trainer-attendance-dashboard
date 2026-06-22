import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const batches = {
    "Batch A": ["John", "David", "Emma", "Sophia", "Chris"],
    "Batch B": ["Alex", "Mia", "Ryan", "Olivia", "James"],
    "Batch C": ["Ava", "Lucas", "Noah", "Ethan", "Grace"],
  };

  const [selectedBatch, setSelectedBatch] = useState("Batch A");
  const [selectedDate, setSelectedDate] = useState("");
  const [search, setSearch] = useState("");
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    const savedData = localStorage.getItem("attendanceData");
    if (savedData) {
      setAttendance(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "attendanceData",
      JSON.stringify(attendance)
    );
  }, [attendance]);

  const markAttendance = (student, status) => {
    if (!selectedDate) {
      alert("Please select a date first");
      return;
    }

    const key = `${selectedBatch}_${selectedDate}`;

    setAttendance({
      ...attendance,
      [key]: {
        ...(attendance[key] || {}),
        [student]: status,
      },
    });
  };

  const filteredStudents =
    batches[selectedBatch].filter((student) =>
      student.toLowerCase().includes(search.toLowerCase())
    );

  const calculatePercentage = () => {
    const key = `${selectedBatch}_${selectedDate}`;

    if (!attendance[key]) return 0;

    const records = Object.values(attendance[key]);

    const presentCount = records.filter(
      (status) => status === "Present"
    ).length;

    return (
      (presentCount / batches[selectedBatch].length) *
      100
    ).toFixed(2);
  };

  const getStatus = (student) => {
    const key = `${selectedBatch}_${selectedDate}`;

    return attendance[key]?.[student] || "Not Marked";
  };

  return (
    <div className="container">

      <h1>Trainer Session Attendance Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="cards">
        <div className="card">
          <h3>Total Batches</h3>
          <p>{Object.keys(batches).length}</p>
        </div>

        <div className="card">
          <h3>Total Students</h3>
          <p>
            {Object.values(batches).flat().length}
          </p>
        </div>

        <div className="card">
          <h3>Attendance %</h3>
          <p>{calculatePercentage()}%</p>
        </div>
      </div>

      {/* Controls */}
      <div className="controls">

        <select
          value={selectedBatch}
          onChange={(e) =>
            setSelectedBatch(e.target.value)
          }
        >
          {Object.keys(batches).map((batch) => (
            <option key={batch}>
              {batch}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) =>
            setSelectedDate(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Search Student"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* Attendance Table */}
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Mark Attendance</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student}>
              <td>{student}</td>

              <td>
                <button
                  className="present"
                  onClick={() =>
                    markAttendance(
                      student,
                      "Present"
                    )
                  }
                >
                  Present
                </button>

                <button
                  className="absent"
                  onClick={() =>
                    markAttendance(
                      student,
                      "Absent"
                    )
                  }
                >
                  Absent
                </button>
              </td>

              <td>{getStatus(student)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>
        Attendance Percentage:
        {calculatePercentage()}%
      </h2>

      {/* Date-wise History */}
      <h2>Attendance History</h2>

      <table>
        <thead>
          <tr>
            <th>Batch</th>
            <th>Date</th>
            <th>Student</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(attendance).flatMap(
            ([key, records]) => {
              const [batch, date] =
                key.split("_");

              return Object.entries(records).map(
                ([student, status], index) => (
                  <tr key={index}>
                    <td>{batch}</td>
                    <td>{date}</td>
                    <td>{student}</td>
                    <td>{status}</td>
                  </tr>
                )
              );
            }
          )}
        </tbody>
      </table>

    </div>
  );
}

export default App;