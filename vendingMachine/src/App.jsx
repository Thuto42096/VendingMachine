import { useState } from 'react'
import './App.css'

const PRICE_PER_COKE = 0.002 // ETH

function App() {
  const [machineBalance, setMachineBalance] = useState(100)
  const [userBalance, setUserBalance] = useState(0)
  const [purchaseAmount, setPurchaseAmount] = useState(1)
  const [restockAmount, setRestockAmount] = useState(10)
  const [isOwner, setIsOwner] = useState(false)
  const [message, setMessage] = useState(null)
  const [messageType, setMessageType] = useState('info')

  function showMessage(text, type = 'success') {
    setMessage(text)
    setMessageType(type)
    setTimeout(() => setMessage(null), 3000)
  }

  function handlePurchase() {
    const amount = parseInt(purchaseAmount, 10)
    if (!amount || amount <= 0) {
      showMessage('Please enter a valid amount.', 'error')
      return
    }
    if (amount > machineBalance) {
      showMessage('Not enough items in stock to complete this purchase.', 'error')
      return
    }
    setMachineBalance((prev) => prev - amount)
    setUserBalance((prev) => prev + amount)
    showMessage(
      `🎉 You purchased ${amount} Coke${amount > 1 ? 's' : ''}! Paid ${(amount * PRICE_PER_COKE).toFixed(3)} ETH.`,
      'success'
    )
  }

  function handleRestock() {
    const amount = parseInt(restockAmount, 10)
    if (!amount || amount <= 0) {
      showMessage('Please enter a valid restock amount.', 'error')
      return
    }
    setMachineBalance((prev) => prev + amount)
    showMessage(`✅ Restocked ${amount} Coke${amount > 1 ? 's' : ''}!`, 'success')
  }

  const totalCost = (purchaseAmount * PRICE_PER_COKE).toFixed(3)
  const stockPercent = Math.min(100, (machineBalance / 100) * 100)

  return (
    <div className="app">
      <header className="header">
        <div className="logo-icon">🥤</div>
        <h1>Coke Vending Machine</h1>
        <p className="subtitle">Price: {PRICE_PER_COKE} ETH per can</p>
      </header>

      {message && (
        <div className={`toast toast--${messageType}`}>{message}</div>
      )}

      <main className="main">
        {/* Machine Panel */}
        <div className="machine-panel">
          <div className="machine-screen">
            <div className="screen-label">MACHINE STOCK</div>
            <div className="stock-number">{machineBalance}</div>
            <div className="stock-label">cans remaining</div>
            <div className="stock-bar">
              <div
                className="stock-bar__fill"
                style={{ width: `${stockPercent}%` }}
              />
            </div>
          </div>

          <div className="cans-display">
            {Array.from({ length: Math.min(machineBalance, 12) }).map((_, i) => (
              <span key={i} className="can">🥤</span>
            ))}
            {machineBalance > 12 && (
              <span className="can-more">+{machineBalance - 12} more</span>
            )}
            {machineBalance === 0 && (
              <span className="out-of-stock">OUT OF STOCK</span>
            )}
          </div>
        </div>

        {/* Purchase Panel */}
        <div className="action-panel">
          <section className="card">
            <h2>🛒 Purchase Cokes</h2>
            <div className="field">
              <label htmlFor="purchase-amount">Amount</label>
              <input
                id="purchase-amount"
                type="number"
                min="1"
                max={machineBalance}
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(e.target.value)}
              />
            </div>
            <div className="cost-display">
              Total cost: <strong>{totalCost} ETH</strong>
            </div>
            <button
              className="btn btn--primary"
              onClick={handlePurchase}
              disabled={machineBalance === 0}
            >
              {machineBalance === 0 ? 'Out of Stock' : 'Buy Now'}
            </button>
          </section>

          {/* User Balance */}
          <section className="card card--balance">
            <h2>🎒 Your Cokes</h2>
            <div className="balance-number">{userBalance}</div>
            <p className="balance-label">can{userBalance !== 1 ? 's' : ''} purchased</p>
          </section>

          {/* Owner Panel */}
          <section className="card card--owner">
            <div className="owner-toggle">
              <label className="toggle-label" htmlFor="owner-switch">
                👑 Owner Mode
              </label>
              <button
                id="owner-switch"
                className={`toggle-btn ${isOwner ? 'toggle-btn--on' : ''}`}
                onClick={() => setIsOwner((v) => !v)}
              >
                {isOwner ? 'ON' : 'OFF'}
              </button>
            </div>

            {isOwner && (
              <div className="restock-form">
                <div className="field">
                  <label htmlFor="restock-amount">Restock Amount</label>
                  <input
                    id="restock-amount"
                    type="number"
                    min="1"
                    value={restockAmount}
                    onChange={(e) => setRestockAmount(e.target.value)}
                  />
                </div>
                <button className="btn btn--owner" onClick={handleRestock}>
                  Restock Machine
                </button>
              </div>
            )}

            {!isOwner && (
              <p className="owner-hint">Enable to access owner controls</p>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <p>Smart contract price: {PRICE_PER_COKE} ETH · Max stock: 100 cans</p>
      </footer>
    </div>
  )
}

export default App
