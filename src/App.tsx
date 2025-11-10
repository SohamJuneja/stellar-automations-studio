import { useState } from 'react';
import ConnectButton from './components/ConnectButton';
import CreateRuleForm from './components/CreateRuleForm';
import ExecuteRule from './components/ExecuteRule';

export default function App() {
  const [owner, setOwner] = useState<string | null>(null);

  return (
    <div className='max-w-3xl mx-auto p-6 space-y-6'>
      <h1 className='text-2xl font-bold'>Stellar Automations Studio (MVP)</h1>
      <ConnectButton onConnected={(a) => setOwner(a)} />
      {owner ? (
        <div className='space-y-6'>
          <section className='border p-4 rounded'>
            <h2 className='font-semibold mb-2'>Create Flow</h2>
            <CreateRuleForm owner={owner} />
          </section>
          <section className='border p-4 rounded'>
            <h2 className='font-semibold mb-2'>Run Flow</h2>
            <ExecuteRule owner={owner} />
            <p className='text-xs text-gray-600 mt-2'>
              MVP note: Only the owner executes, which authorizes token transfers.
            </p>
          </section>
        </div>
      ) : (
        <p>Connect your wallet to continue.</p>
      )}
    </div>
  );
}
