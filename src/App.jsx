import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import MarketList from "./Components/MarketList";
import TradeForm from "./Components/TradeForm";
import Portfolio from "./Components/Portfolio";
import DashboardPage from "./Components/DashboardPage";
import marketsData from "./Data/Markets";

// Reusable wrapper for dummy pages
const PageWrapper = ({ title }) => (
  <div className="page-wrapper container mx-auto p-6">
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="text-gray-500">
      Welcome to the {title} section. This page is under construction 🚧
    </p>
  </div>
);

// Professional Profile Page
const Profile = ({ user, portfolio, totalValue, totalInvested, overallPL, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    accountType: user.accountType,
  });

  const assetsCount = portfolio.length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateUser(formData);
    alert("✅ Profile updated!");
  };

  return (
    <div className="profile-page container mx-auto p-6 space-y-6">
      {/* User Info & Form */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="flex-shrink-0">
          <img
            src={formData.avatar || "https://via.placeholder.com/150"}
            alt={formData.name || "User Avatar"}
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
          />
        </div>

        <form
          className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
          onSubmit={handleSubmit}
        >
          <div className="col-span-2">
            <label className="block text-gray-600 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div className="col-span-2">
            <label className="block text-gray-600 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div className="col-span-1">
            <label className="block text-gray-600 font-medium mb-1">Avatar URL</label>
            <input
              type="text"
              name="avatar"
              value={formData.avatar}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="col-span-1">
            <label className="block text-gray-600 font-medium mb-1">Account Type</label>
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Standard">Standard</option>
              <option value="Premium">Premium</option>
            </select>
          </div>

          <div className="col-span-2 text-right mt-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card bg-gray-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Portfolio Value</p>
          <p className="font-bold text-lg">${totalValue.toFixed(2)}</p>
        </div>
        <div className="stat-card bg-gray-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Total Invested</p>
          <p className="font-bold text-lg">${totalInvested.toFixed(2)}</p>
        </div>
        <div className="stat-card bg-gray-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">Assets</p>
          <p className="font-bold text-lg">{assetsCount}</p>
        </div>
        <div className="stat-card bg-gray-50 p-4 rounded-lg shadow-sm text-center">
          <p className="text-gray-500 text-sm">P/L</p>
          <p className={`font-bold text-lg ${overallPL >= 0 ? "text-green-600" : "text-red-600"}`}>
            {overallPL >= 0 ? `+${overallPL.toFixed(2)}` : overallPL.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Recent Portfolio Activity */}
      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4">Recent Portfolio Activity</h3>
        {portfolio.length === 0 ? (
          <p className="text-gray-500">No trades yet. Start trading to populate your portfolio.</p>
        ) : (
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-gray-600">Asset</th>
                <th className="px-4 py-2 text-gray-600">Shares</th>
                <th className="px-4 py-2 text-gray-600">Price</th>
                <th className="px-4 py-2 text-gray-600">Value</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((p, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition">
                  <td className="px-4 py-2">{p.symbol}</td>
                  <td className="px-4 py-2">{p.amount}</td>
                  <td className="px-4 py-2">${p.price.toFixed(2)}</td>
                  <td className="px-4 py-2 font-bold">${(p.amount * p.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

// App Component
function App() {
  const [portfolio, setPortfolio] = useState([]);
  const [balance, setBalance] = useState(10000);

  const [user, setUser] = useState({
    name: "Melody Collins",
    email: "melody@example.com",
    avatar: "https://via.placeholder.com/150",
    accountType: "Standard",
    balance: balance,
  });

  const handleTrade = (symbol, amount, price, type) => {
    setPortfolio((prev) => {
      let updated = [...prev];
      const index = updated.findIndex((p) => p.symbol === symbol);

      if (type === "buy") {
        const cost = amount * price;
        if (cost > balance) {
          alert("❌ Not enough balance!");
          return prev;
        }
        setBalance((b) => b - cost);

        if (index >= 0) {
          updated[index].amount += amount;
          updated[index].price = price;
        } else {
          updated.push({ symbol, amount, price });
        }
      }

      if (type === "sell") {
        if (index === -1) {
          alert("❌ You don’t own this asset!");
          return prev;
        }

        if (updated[index].amount < amount) {
          alert("❌ Not enough shares to sell!");
          return prev;
        }

        const profit = amount * price;
        setBalance((b) => b + profit);

        updated[index].amount -= amount;
        if (updated[index].amount === 0) updated.splice(index, 1);
      }

      return updated;
    });
  };

  const totalValue = portfolio.reduce((acc, p) => acc + p.amount * p.price, 0);
  const totalInvested = portfolio.reduce((acc, p) => acc + p.amount * p.price, 0);
  const overallPL = totalValue - totalInvested;

  const handleUpdateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar balance={balance} />

      <main className="flex-grow container mx-auto px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <div className="md:col-span-2">
                    <MarketList markets={marketsData} onTrade={handleTrade} />
                  </div>
                  <div>
                    <TradeForm markets={marketsData} onTrade={handleTrade} />
                    <Portfolio
                      portfolio={portfolio}
                      totalValue={totalValue}
                      totalInvested={totalInvested}
                      overallPL={overallPL}
                      user={{ ...user, balance }}
                    />
                  </div>
                </div>
              </>
            }
          />
          <Route path="/markets" element={<MarketList markets={marketsData} onTrade={handleTrade} />} />
          <Route
            path="/portfolio"
            element={
              <Portfolio
                portfolio={portfolio}
                totalValue={totalValue}
                totalInvested={totalInvested}
                overallPL={overallPL}
                user={{ ...user, balance }}
              />
            }
          />
          <Route
            path="/dashboard"
            element={<DashboardPage portfolio={portfolio} balance={balance} markets={marketsData} />}
          />
          <Route
            path="/profile"
            element={
              <Profile
                user={{ ...user, balance }}
                portfolio={portfolio}
                totalValue={totalValue}
                totalInvested={totalInvested}
                overallPL={overallPL}
                onUpdateUser={handleUpdateUser}
              />
            }
          />
          <Route path="/about" element={<PageWrapper title="About Us" />} />
          <Route path="/contact" element={<PageWrapper title="Contact" />} />
          <Route path="/help" element={<PageWrapper title="Help" />} />
          <Route path="/settings" element={<PageWrapper title="Settings" />} />
          <Route path="/history" element={<PageWrapper title="Trade History" />} />
          <Route path="/logout" element={<PageWrapper title="Logging Out..." />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
