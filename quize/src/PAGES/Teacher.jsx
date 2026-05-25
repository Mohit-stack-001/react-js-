import { useState } from "react";
import Sidebar from "../components/Sidebar";
import CreateQuiz from "./CreateQuiz";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./Teacher.css";

const Teacher = () => {
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const quizzes = JSON.parse(localStorage.getItem("quizzes") || "[]");
  const history = JSON.parse(localStorage.getItem("history") || "[]");

  const students = [...new Set(history.map((h) => h.user || "Student"))];

  const filteredHistory =
    filter === "today"
      ? history.filter(
          (h) =>
            new Date(h.date).toDateString() ===
            new Date().toDateString()
        )
      : history;

  const avgScore =
    filteredHistory.length > 0
      ? (
          filteredHistory.reduce((a, b) => a + b.score, 0) /
          filteredHistory.length
        ).toFixed(1)
      : 0;

  const topStudents = [...filteredHistory]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const chartData = filteredHistory.map((h) => ({
    name: h.user,
    score: h.score,
  }));

  const filteredResults = filteredHistory.filter((r) =>
    r.user?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      <Sidebar setPage={setPage} />

      <div className="main">

        {/* ================= DASHBOARD ================= */}
        {page === "dashboard" && (
          <div className="dashboard">

            <div className="header">
              <h2>Dashboard</h2>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
              </select>
            </div>

            {/* STATS */}
            <div className="stats-grid">
              <div className="card">
                <h4>Total Quizzes</h4>
                <h2>{quizzes.length}</h2>
              </div>

              <div className="card">
                <h4>Students</h4>
                <h2>{students.length}</h2>
              </div>

              <div className="card">
                <h4>Attempts</h4>
                <h2>{filteredHistory.length}</h2>
              </div>

              <div className="card">
                <h4>Avg Score</h4>
                <h2>{avgScore}</h2>
              </div>
            </div>

            {/* LEADERBOARD */}
            <div className="card">
              <h4>🏆 Leaderboard</h4>

              {topStudents.length === 0 ? (
                <p>No data yet</p>
              ) : (
                topStudents.map((t, i) => (
                  <div key={i} className="row">
                    <span>#{i + 1} {t.user}</span>
                    <span>{t.score}/{t.total}</span>
                  </div>
                ))
              )}
            </div>

            {/* CHART */}
            <div className="card chart-card">
              <h4>Performance</h4>

              {chartData.length === 0 ? (
                <p>No data to show</p>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* RECENT */}
            <div className="card">
              <h4>Recent Activity</h4>

              {filteredHistory.slice(0, 5).map((h, i) => (
                <div key={i} className="row">
                  <span>{h.user}</span>
                  <span>{h.title}</span>
                  <span>{h.score}/{h.total}</span>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ================= CREATE ================= */}
        {page === "create" && <CreateQuiz />}

        {/* ================= STUDENTS ================= */}
        {page === "students" && (
          <div className="card">
            <h3>Students</h3>

            {students.length === 0 ? (
              <p>No students yet</p>
            ) : (
              students.map((s, i) => (
                <div key={i} className="row">{s}</div>
              ))
            )}
          </div>
        )}

        {/* ================= RESULTS ================= */}
        {page === "results" && (
          <div className="card">

            <div className="header">
              <h3>Results</h3>

              <input
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredResults.length === 0 ? (
              <p>No results found</p>
            ) : (
              filteredResults.map((r, i) => {
                const percent = (r.score / r.total) * 100;

                return (
                  <div key={i} className="result-row">
                    <div>
                      <strong>{r.user}</strong>
                      <p>{r.title}</p>
                    </div>

                    <div className="progress">
                      <div
                        className="bar"
                        style={{ width: percent + "%" }}
                      />
                    </div>

                    <span>{r.score}/{r.total}</span>
                  </div>
                );
              })
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Teacher;