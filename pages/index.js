import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import TokenContract from '../components/TokenContract';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [contractAddress, setContractAddress] = useState('');
  const [ownerAddress, setOwnerAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [totalSupply, setTotalSupply] = useState('0');
  const [symbol, setSymbol] = useState('');
  const [name, setName] = useState('');

  // Contract ABI
  const contractABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint256)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function mint(address to, uint256 amount)",
    "function burn(uint256 amount)",
    "function owner() view returns (address)"
  ];

  useEffect(() => {
    checkIfWalletIsConnected();
  }, []);

  const checkIfWalletIsConnected = async () => {
    try {
      const { ethereum } = window;
      if (!ethereum) {
        alert("MetaMask를 설치해주세요!");
        return;
      }

      const accounts = await ethereum.request({ method: 'eth_accounts' });
      if (accounts.length !== 0) {
        const account = accounts[0];
        setAccount(account);
        setupProvider(account);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const connectWallet = async () => {
    try {
      const { ethereum } = window;
      if (!ethereum) {
        alert("MetaMask를 설치해주세요!");
        return;
      }

      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
      setupProvider(accounts[0]);
    } catch (error) {
      console.error(error);
    }
  };

  const setupProvider = async (account) => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    setProvider(provider);
    setSigner(signer);

    // Load deployment info if exists
    try {
      const response = await fetch('/deployment-info.json');
      const data = await response.json();
      setContractAddress(data.contractAddress);
      setOwnerAddress(data.ownerAddress);

      const contract = new ethers.Contract(data.contractAddress, contractABI, signer);
      setContract(contract);

      loadContractData(contract, account);
    } catch (error) {
      console.log("배포 정보를 불러올 수 없습니다. 컨트랙트를 먼저 배포해주세요.");
    }
  };

  const loadContractData = async (contract, account) => {
    try {
      const name = await contract.name();
      const symbol = await contract.symbol();
      const totalSupply = await contract.totalSupply();
      const balance = await contract.balanceOf(account);

      setName(name);
      setSymbol(symbol);
      setTotalSupply(ethers.formatEther(totalSupply));
      setBalance(ethers.formatEther(balance));
    } catch (error) {
      console.error("컨트랙트 데이터 로딩 실패:", error);
    }
  };

  const handleTransfer = async (to, amount) => {
    if (!contract) return;
    try {
      const tx = await contract.transfer(to, ethers.parseEther(amount));
      await tx.wait();
      alert("전송 완료!");
      loadContractData(contract, account);
    } catch (error) {
      console.error("전송 실패:", error);
      alert("전송 실패: " + error.message);
    }
  };

  const handleMint = async (to, amount) => {
    if (!contract) return;
    try {
      const tx = await contract.mint(to, amount);
      await tx.wait();
      alert("발행 완료!");
      loadContractData(contract, account);
    } catch (error) {
      console.error("발행 실패:", error);
      alert("발행 실패: " + error.message);
    }
  };

  const handleBurn = async (amount) => {
    if (!contract) return;
    try {
      const tx = await contract.burn(amount);
      await tx.wait();
      alert("소각 완료!");
      loadContractData(contract, account);
    } catch (error) {
      console.error("소각 실패:", error);
      alert("소각 실패: " + error.message);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>ERC-20 Token DApp</h1>
        <div className={styles.studentInfo}>
          <p><strong>학번:</strong> 92113669</p>
          <p><strong>이름:</strong> 서동민</p>
        </div>
      </header>

      <main className={styles.main}>
        {!account ? (
          <button className={styles.connectButton} onClick={connectWallet}>
            MetaMask 연결
          </button>
        ) : (
          <div className={styles.content}>
            <section className={styles.infoSection}>
              <h2>계정 정보</h2>
              <div className={styles.infoCard}>
                <p><strong>연결된 지갑:</strong></p>
                <p className={styles.address}>{account}</p>
                <p><strong>컨트랙트 주소:</strong></p>
                <p className={styles.address}>{contractAddress || '배포되지 않음'}</p>
                <p><strong>소유자 주소:</strong></p>
                <p className={styles.address}>{ownerAddress || '배포되지 않음'}</p>
              </div>
            </section>

            {contract && (
              <>
                <section className={styles.tokenInfo}>
                  <h2>토큰 정보</h2>
                  <div className={styles.infoCard}>
                    <p><strong>토큰 이름:</strong> {name}</p>
                    <p><strong>토큰 심볼:</strong> {symbol}</p>
                    <p><strong>총 발행량:</strong> {totalSupply} {symbol}</p>
                    <p><strong>내 잔액:</strong> {balance} {symbol}</p>
                  </div>
                </section>

                <TokenContract
                  contract={contract}
                  account={account}
                  ownerAddress={ownerAddress}
                  symbol={symbol}
                  onTransfer={handleTransfer}
                  onMint={handleMint}
                  onBurn={handleBurn}
                />
              </>
            )}
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <p>ERC-20 Token DApp - Sepolia Testnet</p>
      </footer>
    </div>
  );
}
