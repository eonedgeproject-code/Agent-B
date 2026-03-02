# Deployment Guide

## Prerequisites
- Node.js 18+
- Rust stable
- Solana CLI 3.0.13+
- Anchor CLI 0.32.1

## Build
```bash
npm install
npm run build
anchor build
```

## Deploy to Devnet
```bash
solana config set --url devnet
anchor deploy --provider.cluster devnet
```

## Deploy to Mainnet
```bash
solana config set --url mainnet-beta
anchor deploy --provider.cluster mainnet
```

## Verify
```bash
anchor verify AgBx9ZkT3mnPX5QjWVMrDaWFuaGf8ddji6LW1HVJpump
```
