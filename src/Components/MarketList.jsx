import React, { useState } from "react";
import "../Pages/MarketList.css";

function MarketList({ markets, onTrade }) {
  const [watchlist, setWatchlist] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [tradeType, setTradeType] = useState(null);
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [amount, setAmount] = useState(1);

  const toggleWatchlist = (symbol) => {
    setWatchlist((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
  };

  // Open modal
  const openTradeModal = (market, type) => {
    setSelectedMarket(market);
    setTradeType(type);
    setAmount(1);
    setShowModal(true);
  };

  // Confirm trade
  const handleConfirmTrade = () => {
    if (amount <= 0) {
      alert("Enter a valid amount!");
      return;
    }
    onTrade(selectedMarket.symbol, amount, selectedMarket.price, tradeType); // ✅ update portfolio
    setShowModal(false);
  };

  return (
    <div className="marketlist">
      <div className="table-container">
        <table className="marketlist-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Name</th>
              <th>Price</th>
              <th>Change (24h)</th>
              <th>Market Cap</th>
              <th>Volume</th>
              <th>Trend</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((m) => (
              <tr key={m.symbol}>
                <td>{m.symbol}</td>
                <td>{m.name}</td>
                <td>${m.price.toFixed(2)}</td>
                <td className={m.change >= 0 ? "positive-change" : "negative-change"}>
                  {m.change >= 0 ? `+${m.change}%` : `${m.change}%`}
                </td>
                <td>${m.marketCap}B</td>
                <td>${m.volume}M</td>
                <td>
                  {m.change >= 0 ? (
                    <span className="trend-up">⬆️ Bullish</span>
                  ) : (
                    <span className="trend-down">⬇️ Bearish</span>
                  )}
                </td>
                <td className="actions-cell">
                  <button
                    className="btn-buy"
                    onClick={() => openTradeModal(m, "buy")}
                  >
                    Buy
                  </button>
                  <button
                    className="btn-sell"
                    onClick={() => openTradeModal(m, "sell")}
                  >
                    Sell
                  </button>
                  <button
                    className={`btn-watchlist ${watchlist.includes(m.symbol) ? "active" : ""}`}
                    onClick={() => toggleWatchlist(m.symbol)}
                  >
                    {watchlist.includes(m.symbol) ? "★" : "☆"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="last-updated">
        ⏱️ Last updated: {new Date().toLocaleTimeString()}
      </p>

      {/* ✅ Trade Modal */}
      {showModal && (
        <div className="trade-modal">
          <div className="trade-modal-content">
            <h2>
              {tradeType === "buy" ? "Buy" : "Sell"} {selectedMarket?.name} ({selectedMarket?.symbol})
            </h2>
            <p>Current Price: ${selectedMarket?.price.toFixed(2)}</p>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              min="1"
              className="trade-input"
            />

            <div className="trade-actions">
              <button
                className={`btn-${tradeType}`}
                onClick={handleConfirmTrade}
              >
                Confirm {tradeType}
              </button>
              <button
                className="btn-cancel"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MarketList;
