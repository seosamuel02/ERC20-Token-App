import { useState } from 'react';
import styles from '../styles/TokenContract.module.css';

export default function TokenContract({ contract, account, ownerAddress, symbol, onTransfer, onMint, onBurn }) {
  const [transferTo, setTransferTo] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [mintTo, setMintTo] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [burnAmount, setBurnAmount] = useState('');

  const isOwner = account && ownerAddress && account.toLowerCase() === ownerAddress.toLowerCase();

  const handleTransferSubmit = (e) => {
    e.preventDefault();
    if (transferTo && transferAmount) {
      onTransfer(transferTo, transferAmount);
      setTransferTo('');
      setTransferAmount('');
    }
  };

  const handleMintSubmit = (e) => {
    e.preventDefault();
    if (mintTo && mintAmount) {
      onMint(mintTo, mintAmount);
      setMintTo('');
      setMintAmount('');
    }
  };

  const handleBurnSubmit = (e) => {
    e.preventDefault();
    if (burnAmount) {
      onBurn(burnAmount);
      setBurnAmount('');
    }
  };

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h2>토큰 전송</h2>
        <form onSubmit={handleTransferSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>받는 주소:</label>
            <input
              type="text"
              value={transferTo}
              onChange={(e) => setTransferTo(e.target.value)}
              placeholder="0x..."
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>수량 ({symbol}):</label>
            <input
              type="number"
              step="0.01"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="0.0"
              required
            />
          </div>
          <button type="submit" className={styles.button}>전송</button>
        </form>
      </section>

      {isOwner && (
        <>
          <section className={styles.section}>
            <h2>토큰 발행 (Owner Only)</h2>
            <form onSubmit={handleMintSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label>받는 주소:</label>
                <input
                  type="text"
                  value={mintTo}
                  onChange={(e) => setMintTo(e.target.value)}
                  placeholder="0x..."
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>수량 ({symbol}):</label>
                <input
                  type="number"
                  value={mintAmount}
                  onChange={(e) => setMintAmount(e.target.value)}
                  placeholder="0"
                  required
                />
              </div>
              <button type="submit" className={styles.button}>발행</button>
            </form>
          </section>
        </>
      )}

      <section className={styles.section}>
        <h2>토큰 소각</h2>
        <form onSubmit={handleBurnSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>수량 ({symbol}):</label>
            <input
              type="number"
              value={burnAmount}
              onChange={(e) => setBurnAmount(e.target.value)}
              placeholder="0"
              required
            />
          </div>
          <button type="submit" className={styles.button}>소각</button>
        </form>
      </section>
    </div>
  );
}
