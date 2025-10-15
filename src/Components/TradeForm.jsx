import React, { useState, useEffect } from "react";
import "../Pages/TradeForm.css";

function TradeForm({ markets, onTrade }) {
  const [symbol, setSymbol] = useState(markets[0].symbol);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("buy");
  const [orderType, setOrderType] = useState("market");
  const [price, setPrice] = useState(markets[0].price);
  const [customPrice, setCustomPrice] = useState("");
  const [message, setMessage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // 🔹 loader state

  const [balance] = useState(5000); 
  const feeRate = 0.002;

  useEffect(() => {
    const market = markets.find((m) => m.symbol === symbol);
    if (market) setPrice(market.price);
  }, [symbol, markets]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(amount) <= 0) {
      setMessage("⚠️ Amount must be greater than 0.");
      return;
    }

    const tradePrice = orderType === "limit" ? Number(customPrice) : price;
    if (orderType === "limit" && (!customPrice || tradePrice <= 0)) {
      setMessage("⚠️ Enter a valid limit price.");
      return;
    }

    const totalCost = Number(amount) * tradePrice;
    if (type === "buy" && totalCost > balance) {
      setMessage("⚠️ Not enough balance to place this order.");
      return;
    }

    setShowConfirm(true);
  };

  const confirmTrade = () => {
    setIsLoading(true); // show loader
    const tradePrice = orderType === "limit" ? Number(customPrice) : price;

    setTimeout(() => {
      onTrade(symbol, Number(amount), tradePrice, type, orderType);

      setMessage(`✅ ${type.toUpperCase()} order placed for ${amount} ${symbol}.`);
      resetForm();
      setShowConfirm(false);
      setIsLoading(false); // hide loader

      setTimeout(() => setMessage(""), 4000);
    }, 2000); // simulate API call (2s)
  };

  const resetForm = () => {
    setSymbol(markets[0].symbol);
    setAmount("");
    setType("buy");
    setOrderType("market");
    setPrice(markets[0].price);
    setCustomPrice("");
  };

  const effectivePrice = orderType === "limit" && customPrice ? Number(customPrice) : price;
  const estimatedValue = amount ? (amount * effectivePrice).toFixed(2) : "0.00";
  const estimatedFee = amount ? (amount * effectivePrice * feeRate).toFixed(2) : "0.00";
  const netValue = (estimatedValue - estimatedFee).toFixed(2);

  return (
    <div className="tradeform">
      {isLoading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}

      <h2 className="tradeform-title">Trading Panel</h2>
      {message && <div className="tradeform-message">{message}</div>}

      <form onSubmit={handleSubmit} className="tradeform-form">
        <div className="tradeform-info balance">
          Balance: <span>${balance.toFixed(2)}</span>
        </div>

        <label className="tradeform-label">
          Asset
          <select
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="tradeform-select"
          >
            {markets.map((m) => (
              <option key={m.symbol} value={m.symbol}>
                {m.symbol} - {m.name}
              </option>
            ))}
          </select>
        </label>

        <div className="tradeform-info">
          Market Price: <span>${price.toFixed(2)}</span>
        </div>

        <label className="tradeform-label">
          Amount
          <input
            type="number"
            min="1"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="tradeform-input"
            required
          />
        </label>
        <div className="quick-buttons">
          <button type="button" onClick={() => setAmount((balance / price * 0.25).toFixed(2))}>25%</button>
          <button type="button" onClick={() => setAmount((balance / price * 0.5).toFixed(2))}>50%</button>
          <button type="button" onClick={() => setAmount((balance / price).toFixed(2))}>100%</button>
        </div>

        <label className="tradeform-label">
          Order Type
          <select
            value={orderType}
            onChange={(e) => setOrderType(e.target.value)}
            className="tradeform-select"
          >
            <option value="market">Market</option>
            <option value="limit">Limit</option>
          </select>
        </label>

        {orderType === "limit" && (
          <label className="tradeform-label">
            Limit Price
            <input
              type="number"
              placeholder="Enter limit price"
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              className="tradeform-input"
              required
            />
          </label>
        )}

        <div className="tradeform-toggle">
          <button
            type="button"
            className={`btn-type ${type === "buy" ? "active-buy" : ""}`}
            onClick={() => setType("buy")}
          >
            Buy
          </button>
          <button
            type="button"
            className={`btn-type ${type === "sell" ? "active-sell" : ""}`}
            onClick={() => setType("sell")}
          >
            Sell
          </button>
        </div>

        <div className="tradeform-summary">
          <p>Estimated {type === "buy" ? "Cost" : "Return"}: <strong>${estimatedValue}</strong></p>
          <p>Fees (0.2%): <strong>${estimatedFee}</strong></p>
          <p>Net {type === "buy" ? "Cost" : "Return"}: <strong>${netValue}</strong></p>
        </div>

        <div className="tradeform-buttons">
          <button
            type="submit"
            className="btn-submit"
            disabled={!amount || (orderType === "limit" && !customPrice) || isLoading}
          >
            {isLoading ? "Processing..." : "Submit Trade"}
          </button>
          <button type="button" className="btn-reset" onClick={resetForm} disabled={isLoading}>
            Reset
          </button>
        </div>
      </form>

      {showConfirm && !isLoading && (
        <div className="confirm-modal">
          <div className="confirm-box">
            <h3>Confirm Trade</h3>
            <p>
              {type.toUpperCase()} {amount} {symbol} at $
              {orderType === "limit" ? customPrice : price.toFixed(2)} ({orderType})
            </p>
            <p>Total: ${estimatedValue} | Fee: ${estimatedFee} | Net: ${netValue}</p>
            <div className="confirm-buttons">
              <button onClick={confirmTrade} className="btn-submit">Confirm</button>
              <button onClick={() => setShowConfirm(false)} className="btn-reset">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TradeForm;
