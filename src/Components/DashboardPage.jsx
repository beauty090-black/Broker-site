import React, { useState } from "react";
import { Sparklines, SparklinesLine } from "react-sparklines";
import "../Pages/DashboardPage.css";
import userAvatar from "../assets/user-avatar.jpg";

/* --- Subcomponents --- */
function SummaryCards({ balance, totalValue, totalInvested, overallPL }) {
  return (
    <div className="summary-cards">
      <div className="card">
        <h3>Balance</h3>
        <p className="value">${balance.toFixed(2)}</p>
      </div>
      <div className="card">
        <h3>Portfolio Value</h3>
        <p className="value">${totalValue.toFixed(2)}</p>
      </div>
      <div className="card">
        <h3>Total Invested</h3>
        <p className="value">${totalInvested.toFixed(2)}</p>
      </div>
      <div className="card">
        <h3>Profit / Loss</h3>
        <p className={`value ${overallPL >= 0 ? "profit" : "loss"}`}>
          ${overallPL.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

function QuickActions({ onDeposit, onWithdraw, onTrade }) {
  return (
    <div className="section quick-actions">
      <h2>Quick Actions</h2>
      <div className="action-buttons">
        <button className="action-btn deposit" onClick={onDeposit}>
          Deposit
        </button>
        <button className="action-btn withdraw" onClick={onWithdraw}>
          Withdraw
        </button>
        <button className="action-btn trade" onClick={onTrade}>
          Trade
        </button>
      </div>
    </div>
  );
}

function PortfolioPage({ portfolio, totalValue }) {
  return (
    <div className="section">
      <h2>Portfolio Allocation</h2>
      {!portfolio.length && <p>No assets in your portfolio yet.</p>}
      {portfolio.map((trade, index) => {
        const percent = ((trade.amount * trade.price) / totalValue) * 100;
        return (
          <div key={index} className="allocation-bar">
            <div className="allocation-header">
              <span>
                {trade.symbol} ({percent.toFixed(1)}%)
              </span>
              <Sparklines
                data={trade.history || [trade.price]}
                width={100}
                height={20}
              >
                <SparklinesLine color="#667eea" />
              </Sparklines>
            </div>
            <div className="progress-bar">
              <div className="filled" style={{ width: `${percent}%` }}></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MarketPage({ markets }) {
  return (
    <div className="section">
      <h2>Market Overview</h2>
      {!markets.length && <p>No market data available.</p>}
      <div className="market-grid">
        {markets.map((m) => (
          <div key={m.symbol} className="market-card">
            <h3>{m.symbol}</h3>
            <p>{m.name}</p>
            <Sparklines data={m.history || [m.price]} width={80} height={20}>
              <SparklinesLine color={m.change >= 0 ? "#28a745" : "#dc3545"} />
            </Sparklines>
            <p className="price">${m.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionsPage() {
  return (
    <div className="section">
      <h2>Transactions</h2>
      <table className="trades-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Asset</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2025-09-28</td>
            <td>BTC</td>
            <td>0.5</td>
            <td>Buy</td>
            <td>Completed</td>
          </tr>
          <tr>
            <td>2025-09-27</td>
            <td>ETH</td>
            <td>1.2</td>
            <td>Sell</td>
            <td>Completed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function NotificationsPage() {
  return (
    <div className="section">
      <h2>Notifications</h2>
      <ul className="notifications-list">
        <li>BTC price reached $60,000.</li>
        <li>Portfolio profit exceeded $5,000.</li>
        <li>New market trend alert on ETH.</li>
      </ul>
    </div>
  );
}

function SettingsPage({ user, setUser }) {
  const handleNameChange = (e) => setUser({ ...user, name: e.target.value });
  return (
    <div className="section">
      <h2>Settings</h2>
      <label>
        Username:
        <input type="text" value={user.name} onChange={handleNameChange} />
      </label>
      <label>
        Email:
        <input
          type="email"
          value={user.email || ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
      </label>
      <label>
        Password:
        <input type="password" placeholder="Enter new password" />
      </label>
      <label>
        Theme:
        <select
          value={user.theme || "light"}
          onChange={(e) => setUser({ ...user, theme: e.target.value })}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </div>
  );
}

/* --- Main Dashboard --- */
function DashboardPage({
  initialPortfolio = [],
  initialMarkets = [],
  initialBalance = 10000,
  initialUser = { name: "Guest", avatar: userAvatar },
  onLogout,
}) {
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [markets] = useState(initialMarkets);
  const [balance, setBalance] = useState(initialBalance);
  const [user, setUser] = useState(initialUser);
  const [activePage, setActivePage] = useState("dashboard");

  const totalValue = portfolio.reduce((acc, p) => acc + p.amount * p.price, 0);
  const totalInvested = portfolio.reduce((acc, p) => acc + p.amount * p.price, 0);
  const overallPL = totalValue - totalInvested;

  // ✅ Deposit
  const handleDeposit = () => {
    const amount = parseFloat(prompt("Enter deposit amount:"));
    if (!isNaN(amount) && amount > 0) {
      setBalance(balance + amount);
    } else {
      alert("Invalid deposit amount");
    }
  };

  // ✅ Withdraw
  const handleWithdraw = () => {
    const amount = parseFloat(prompt("Enter withdrawal amount:"));
    if (!isNaN(amount) && amount > 0 && amount <= balance) {
      setBalance(balance - amount);
    } else {
      alert("Invalid or insufficient funds");
    }
  };

  // ✅ Trade (simple buy BTC at $50,000 for demo)
  const handleTrade = () => {
    const amount = parseFloat(prompt("Enter BTC amount to buy:"));
    const btcPrice = 50000;
    const cost = amount * btcPrice;

    if (!isNaN(amount) && amount > 0 && cost <= balance) {
      setBalance(balance - cost);
      setPortfolio((prev) => [...prev, { symbol: "BTC", amount, price: btcPrice }]);
    } else {
      alert("Invalid trade or insufficient funds");
    }
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
    alert("Logged out"); // Replace with actual logout logic
  };

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img
            src={user.avatar || userAvatar}
            alt={user.name || "Guest"}
            className="avatar"
          />
          <h2 className="user-name">{user.name || "Guest"}</h2>
        </div>
        <nav className="sidebar-nav">
          {[
            "dashboard",
            "portfolio",
            "markets",
            "transactions",
            "notifications",
            "settings",
          ].map((page) => (
            <button
              key={page}
              className={activePage === page ? "active" : ""}
              onClick={() => setActivePage(page)}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </button>
          ))}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {activePage === "dashboard" && (
          <>
            <h1 className="dashboard-title">Welcome, {user.name}</h1>
            <SummaryCards
              balance={balance}
              totalValue={totalValue}
              totalInvested={totalInvested}
              overallPL={overallPL}
            />
            <QuickActions
              onDeposit={handleDeposit}
              onWithdraw={handleWithdraw}
              onTrade={handleTrade}
            />
          </>
        )}
        {activePage === "portfolio" && (
          <PortfolioPage portfolio={portfolio} totalValue={totalValue} />
        )}
        {activePage === "markets" && <MarketPage markets={markets} />}
        {activePage === "transactions" && <TransactionsPage />}
        {activePage === "notifications" && <NotificationsPage />}
        {activePage === "settings" && (
          <SettingsPage user={user} setUser={setUser} />
        )}
      </main>
    </div>
  );
}

export default DashboardPage;
