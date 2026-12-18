/* WalletConnectModal.tsx */

import React from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletConnect } from '@solana/wallet-adapter-walletconnect';

const WalletConnectModal = () => {
    const wallet = useWallet();

    const connectWallet = async () => {
        if (!wallet.connected) {
            try {
                await wallet.connect(new WalletConnect());
                console.log('Wallet connected successfully:', wallet.publicKey);
            } catch (error) {
                console.error('Error connecting wallet:', error);
            }
        } else {
            console.log('Wallet already connected:', wallet.publicKey);
        }
    };

    return (
        <div>
            <button onClick={connectWallet}>Connect Wallet</button>
            {wallet.connected && <div>Connected wallet: {wallet.publicKey.toBase58()}</div>}
        </div>
    );
};

export default WalletConnectModal;