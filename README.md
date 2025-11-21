# ERC-20 Token DApp

학번: 92113669
이름: 서동민

## 프로젝트 개요

ERC-20 표준 토큰 컨트랙트 및 DApp 구현 프로젝트입니다.

## 기능

- **토큰 정보 조회**: 토큰 이름, 심볼, 총 발행량, 잔액 확인
- **토큰 전송**: 다른 주소로 토큰 전송
- **토큰 발행**: Owner만 새로운 토큰 발행 가능
- **토큰 소각**: 자신의 토큰 소각

## 기술 스택

- **Smart Contract**: Solidity 0.8.20, OpenZeppelin Contracts
- **Frontend**: Next.js, React, ethers.js
- **Development**: Hardhat
- **Network**: Sepolia Testnet
- **Deployment**: Vercel

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 입력:

```
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY
PRIVATE_KEY=your-private-key-here
```

### 3. 스마트 컨트랙트 컴파일

```bash
npm run compile
```

### 4. 스마트 컨트랙트 배포 (Sepolia)

```bash
npm run deploy
```

배포 후 `deployment-info.json` 파일이 생성되며, 이 파일을 `public/` 폴더로 복사:

```bash
cp deployment-info.json public/
```

### 5. 프론트엔드 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

## 배포 정보

- **컨트랙트 주소**: [배포 후 기입]
- **소유자 주소**: [배포 후 기입]
- **네트워크**: Sepolia Testnet
- **배포된 앱**: [Vercel URL]

## 스마트 컨트랙트

### MyToken.sol

OpenZeppelin의 ERC20과 Ownable을 상속받아 구현:

- `name`: "SeoDongMin Token"
- `symbol`: "SDM"
- `mint(address, uint256)`: Owner만 실행 가능
- `burn(uint256)`: 누구나 자신의 토큰 소각 가능

## 사용 방법

1. MetaMask 지갑 연결 (Sepolia 네트워크)
2. 컨트랙트 정보 및 잔액 확인
3. 토큰 전송, 발행, 소각 기능 사용

## 라이선스

MIT
