import { useState } from 'react';
import { automationClient } from '../contracts/automation';

type Recipient = { to: string; bps: number };

export default function CreateRuleForm({ owner }: { owner: string }) {
  const [token, setToken] = useState('');
  const [minBalance, setMinBalance] = useState('10000000');
  const [intervalSec, setIntervalSec] = useState('60');
  const [recipients, setRecipients] = useState<Recipient[]>([{ to: '', bps: 10000 }]);
  const [status, setStatus] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = recipients.reduce((acc, r) => acc + Number(r.bps), 0);
    if (sum !== 10000) {
      setStatus('Recipients bps must sum to 10000 exactly.');
      return;
    }

    void (async () => {
      try {
        setStatus('Sending tx...');
        const client = automationClient(owner);

        const ruleId: unknown = await (client as any).create_rule(
          owner,
          token,
          BigInt(minBalance),
          { OnTick: BigInt(intervalSec) },
          recipients.map((r) => ({ to: r.to, bps: Number(r.bps) })),
          0
        );

        setStatus(`Rule created with ID ${String(ruleId)}`);
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : String(err);
        setStatus(`Error: ${errorMessage}`);
      }
    })();
  };

  return (
    <form onSubmit={onSubmit} className='space-y-3'>
      <div>
        <label className='block text-sm font-medium'>Token (contract address)</label>
        <input className='border px-2 py-1 w-full' value={token} onChange={(e) => setToken(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>Min Balance (smallest units)</label>
        <input className='border px-2 py-1 w-full' value={minBalance} onChange={(e) => setMinBalance(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>OnTick Interval (seconds)</label>
        <input className='border px-2 py-1 w-full' value={intervalSec} onChange={(e) => setIntervalSec(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>Recipients (sum bps = 10000)</label>
        {recipients.map((r, i) => (
          <div key={`recipient-${i}-${r.to}`} className='flex gap-2 mt-1'>
            <input
              placeholder='to (address)'
              className='border px-2 py-1 flex-1'
              value={r.to}
              onChange={(e) => {
                const x = [...recipients];
                x[i] = { ...x[i], to: e.target.value };
                setRecipients(x);
              }}
            />
            <input
              placeholder='bps'
              type='number'
              className='border px-2 py-1 w-28'
              value={r.bps}
              onChange={(e) => {
                const x = [...recipients];
                x[i] = { ...x[i], bps: Number(e.target.value) };
                setRecipients(x);
              }}
            />
          </div>
        ))}
        <button
          type='button'
          className='text-sm underline mt-1'
          onClick={() => setRecipients((r) => [...r, { to: '', bps: 0 }])}
        >
          + Add recipient
        </button>
      </div>
      <button type='submit' className='px-4 py-2 rounded bg-green-600 text-white'>
        Create Rule
      </button>
      <div className='text-sm'>{status}</div>
    </form>
  );
}
EOFcat > src/components/CreateRuleForm.tsx << 'EOF'
import { useState } from 'react';
import { automationClient } from '../contracts/automation';

type Recipient = { to: string; bps: number };

export default function CreateRuleForm({ owner }: { owner: string }) {
  const [token, setToken] = useState('');
  const [minBalance, setMinBalance] = useState('10000000');
  const [intervalSec, setIntervalSec] = useState('60');
  const [recipients, setRecipients] = useState<Recipient[]>([{ to: '', bps: 10000 }]);
  const [status, setStatus] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = recipients.reduce((acc, r) => acc + Number(r.bps), 0);
    if (sum !== 10000) {
      setStatus('Recipients bps must sum to 10000 exactly.');
      return;
    }

    void (async () => {
      try {
        setStatus('Sending tx...');
        const client = automationClient(owner);

        const ruleId: unknown = await (client as any).create_rule(
          owner,
          token,
          BigInt(minBalance),
          { OnTick: BigInt(intervalSec) },
          recipients.map((r) => ({ to: r.to, bps: Number(r.bps) })),
          0
        );

        setStatus(`Rule created with ID ${String(ruleId)}`);
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : String(err);
        setStatus(`Error: ${errorMessage}`);
      }
    })();
  };

  return (
    <form onSubmit={onSubmit} className='space-y-3'>
      <div>
        <label className='block text-sm font-medium'>Token (contract address)</label>
        <input className='border px-2 py-1 w-full' value={token} onChange={(e) => setToken(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>Min Balance (smallest units)</label>
        <input className='border px-2 py-1 w-full' value={minBalance} onChange={(e) => setMinBalance(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>OnTick Interval (seconds)</label>
        <input className='border px-2 py-1 w-full' value={intervalSec} onChange={(e) => setIntervalSec(e.target.value)} />
      </div>
      <div>
        <label className='block text-sm font-medium'>Recipients (sum bps = 10000)</label>
        {recipients.map((r, i) => (
          <div key={`recipient-${i}-${r.to}`} className='flex gap-2 mt-1'>
            <input
              placeholder='to (address)'
              className='border px-2 py-1 flex-1'
              value={r.to}
              onChange={(e) => {
                const x = [...recipients];
                x[i] = { ...x[i], to: e.target.value };
                setRecipients(x);
              }}
            />
            <input
              placeholder='bps'
              type='number'
              className='border px-2 py-1 w-28'
              value={r.bps}
              onChange={(e) => {
                const x = [...recipients];
                x[i] = { ...x[i], bps: Number(e.target.value) };
                setRecipients(x);
              }}
            />
          </div>
        ))}
        <button
          type='button'
          className='text-sm underline mt-1'
          onClick={() => setRecipients((r) => [...r, { to: '', bps: 0 }])}
        >
          + Add recipient
        </button>
      </div>
      <button type='submit' className='px-4 py-2 rounded bg-green-600 text-white'>
        Create Rule
      </button>
      <div className='text-sm'>{status}</div>
    </form>
  );
}
