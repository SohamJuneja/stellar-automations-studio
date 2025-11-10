import { useState } from 'react';
import { connectWallet } from '../wallet';

export default function ConnectButton({ onConnected }: { onConnected: (a: string) => void }) {
  const [addr, setAddr] = useState<string | null>(null);
  return (
    <button
      type="button"
      className='px-4 py-2 rounded bg-black text-white'
      onClick={() => {
        void (async () => {
          const a = await connectWallet();
          if (a) {
            setAddr(a);
            onConnected(a);
          }
        })();
      }}
    >
      {addr ? `Connected: ${addr.slice(0, 6)}...` : 'Connect Wallet'}
    </button>
  );
}
