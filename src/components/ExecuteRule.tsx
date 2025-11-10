import { useState } from 'react';
import { automationClient } from '../contracts/automation';

export default function ExecuteRule({ owner }: { owner: string }) {
  const [id, setId] = useState('0');
  const [status, setStatus] = useState('');

  const run = () => {
    void (async () => {
      try {
        setStatus('Executing...');
        const client = automationClient(owner);
        const result: unknown = await (client as any).execute(Number(id));
        console.log('Execute result:', result);
        setStatus('Executed. If interval/balance conditions met, it paid recipients.');
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : String(err);
        setStatus(`Error: ${errorMessage}`);
      }
    })();
  };

  return (
    <div className='space-y-2'>
      <div className='flex gap-2'>
        <input className='border px-2 py-1' value={id} onChange={(e) => setId(e.target.value)} />
        <button type="button" className='px-4 py-2 rounded bg-blue-600 text-white' onClick={run}>
          Run Now
        </button>
      </div>
      <div className='text-sm'>{status}</div>
    </div>
  );
}
