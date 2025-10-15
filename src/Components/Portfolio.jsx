import React, { Fragment } from "react";
import PropTypes from "prop-types";
import "../Pages/Portfolio.css";
import { useNavigate } from "react-router-dom"; // ✅ Add
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Portfolio({ portfolio, totalValue, totalInvested, overallPL, user }) {
  const navigate = useNavigate(); // ✅ Add

  const chartData = portfolio.map((p) => ({
    name: p.symbol,
    value: p.amount * p.price,
  }));

  const growthData = [
    { day: "Mon", value: totalInvested * 0.9 },
    { day: "Tue", value: totalInvested * 0.95 },
    { day: "Wed", value: totalValue * 0.97 },
    { day: "Thu", value: totalValue * 1.01 },
    { day: "Fri", value: totalValue },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8A2BE2"];

  let best = null,
    worst = null;
  if (portfolio.length > 0) {
    best = portfolio.reduce((a, b) =>
      a.amount * a.price > b.amount * b.price ? a : b
    );
    worst = portfolio.reduce((a, b) =>
      a.amount * a.price < b.amount * b.price ? a : b
    );
  }

  return (
    <div className="portfolio">
      {/* User Profile */}
      <div className="user-profile">
        <img
          src={user?.avatar || "https://via.placeholder.com/100"}
          alt={user?.name || "User Avatar"}
          className="user-avatar"
        />
        <div className="user-info">
          <h3>{user?.name || "Anonymous"}</h3>
          <div className="user-badges">
            {user?.email && <span className="badge">📧 {user.email}</span>}
            {user?.accountType && <span className="badge">💼 {user.accountType}</span>}
          </div>
          <p>
            Balance: ${user?.balance !== undefined ? user.balance.toFixed(2) : "0.00"}
          </p>
          <p>
            Holdings: {portfolio.length} {portfolio.length === 1 ? "asset" : "assets"}
          </p>
          <p className={overallPL >= 0 ? "text-green" : "text-red"}>
            Overall P/L: {overallPL >= 0 ? `+${overallPL.toFixed(2)}` : overallPL.toFixed(2)}
          </p>
          {/* ✅ Navigate to profile */}
          <button
            className="view-profile-btn"
            onClick={() => navigate("/profile")}
          >
            View Profile
          </button>
        </div>
      </div>

      <h2 className="portfolio-title">📊 My Portfolio</h2>

      {portfolio.length === 0 ? (
        <p className="empty-text">
          No holdings yet. Start trading to build your portfolio!
        </p>
      ) : (
        <Fragment>
          {/* Summary Cards */}
          <div className="summary-grid">
            <div className="summary-card">
              <h3>Total Invested</h3>
              <p>${totalInvested.toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>Total Value</h3>
              <p>${totalValue.toFixed(2)}</p>
            </div>
            <div className={`summary-card ${overallPL >= 0 ? "text-green" : "text-red"}`}>
              <h3>Overall P/L</h3>
              <p>{overallPL >= 0 ? `+${overallPL.toFixed(2)}` : overallPL.toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>ROI %</h3>
              <p>{(((totalValue - totalInvested) / totalInvested) * 100).toFixed(2)}%</p>
            </div>
          </div>

          {/* Best & Worst performer */}
          <div className="performers">
            <div className="performer-card best">
              <h3>🚀 Top Performer</h3>
              {best && <p>{best.symbol} – ${(best.amount * best.price).toFixed(2)}</p>}
            </div>
            <div className="performer-card worst">
              <h3>📉 Worst Performer</h3>
              {worst && <p>{worst.symbol} – ${(worst.amount * worst.price).toFixed(2)}</p>}
            </div>
          </div>

          {/* Portfolio Holdings */}
          <div className="portfolio-cards">
            {portfolio.map((p, i) => {
              const currentValue = p.amount * p.price;
              const allocation = ((currentValue / totalValue) * 100).toFixed(2);
              const profitLoss = 0; // Placeholder
              return (
                <div key={i} className="portfolio-card">
                  <h3 className="symbol">{p.symbol}</h3>
                  <p><strong>Shares:</strong> {p.amount}</p>
                  <p><strong>Buy Price:</strong> ${p.price.toFixed(2)}</p>
                  <p><strong>Current Value:</strong> ${currentValue.toFixed(2)}</p>
                  <p><strong>Allocation:</strong> {allocation}%</p>
                  <div className="allocation-bar">
                    <div className="allocation-fill" style={{ width: `${allocation}%` }}></div>
                  </div>
                  <p className={profitLoss >= 0 ? "text-green" : "text-red"}>
                    <strong>P/L:</strong> {profitLoss >= 0 ? `+${profitLoss.toFixed(2)} 📈` : `${profitLoss.toFixed(2)} 📉`}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Portfolio Charts */}
          <div className="charts-grid">
            <div className="portfolio-chart">
              <h3>📈 Portfolio Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="portfolio-chart">
              <h3>📊 Portfolio Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#0088FE" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Fragment>
      )}
    </div>
  );
}

Portfolio.propTypes = {
  portfolio: PropTypes.array.isRequired,
  totalValue: PropTypes.number.isRequired,
  totalInvested: PropTypes.number.isRequired,
  overallPL: PropTypes.number.isRequired,
  user: PropTypes.shape({
    avatar: PropTypes.string,
    name: PropTypes.string,
    email: PropTypes.string,
    balance: PropTypes.number,
    accountType: PropTypes.string,
  }),
};

export default Portfolio;
