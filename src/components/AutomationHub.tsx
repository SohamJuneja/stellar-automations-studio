import { useState } from 'react';
import { Button, Card, Heading, Input, Text } from '@stellar/design-system';
import { useWallet } from '../hooks/useWallet';
import contract from '../contracts/automation_hub';

export function AutomationHub() {
  const { address } = useWallet();
  const [contractId, setContractId] = useState<string>('');
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Form state for creating rules
  const [tokenAddress, setTokenAddress] = useState('');
  const [minBalance, setMinBalance] = useState('');
  const [interval, setInterval] = useState('3600'); // 1 hour default
  const [recipient1, setRecipient1] = useState('');
  const [bps1, setBps1] = useState('5000'); // 50%
  const [recipient2, setRecipient2] = useState('');
  const [bps2, setBps2] = useState('5000'); // 50%
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  if (!address) {
    return (
      <Text as="p" size="md">
        Connect wallet to use Automation Hub
      </Text>
    );
  }

  const initContract = async () => {
    if (!contractId) {
      setMessage('Please enter contract ID first');
      return;
    }
    
    try {
      setLoading(true);
      setMessage('Initializing contract...');
      
      const { result } = await contract.init({}, { contractId });
      
      if (result.isErr()) {
        setMessage(`❌ Error: ${result.unwrapErr()}`);
      } else {
        setIsInitialized(true);
        setMessage('✅ Contract initialized successfully!');
      }
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const createRule = async () => {
    if (!contractId || !isInitialized) {
      setMessage('Please initialize contract first');
      return;
    }

    // Validate inputs
    if (!tokenAddress || !minBalance || !recipient1 || !recipient2) {
      setMessage('Please fill all fields');
      return;
    }

    const totalBps = parseInt(bps1) + parseInt(bps2);
    if (totalBps !== 10000) {
      setMessage(`❌ Basis points must sum to 10000 (currently ${totalBps})`);
      return;
    }

    try {
      setLoading(true);
      setMessage('Creating rule...');

      const recipients = [
        { to: recipient1, bps: parseInt(bps1) },
        { to: recipient2, bps: parseInt(bps2) },
      ];

      const { result } = await contract.create_rule(
        {
          owner: address,
          token: tokenAddress,
          min_balance: BigInt(minBalance),
          trigger: { tag: 'OnTick', values: [BigInt(interval)] },
          recipients,
          keeper_bps: 0,
        },
        { contractId }
      );

      if (result.isErr()) {
        setMessage(`❌ Error: ${result.unwrapErr()}`);
      } else {
        const ruleId = result.unwrap();
        setMessage(`✅ Rule created! ID: ${ruleId}`);
        
        // Clear form
        setTokenAddress('');
        setMinBalance('');
        setRecipient1('');
        setRecipient2('');
      }
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Heading as="h1" size="lg">Automation Hub</Heading>
      <Text style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        Create automated token distribution rules with time-based triggers
      </Text>

      {/* Contract Setup */}
      <Card style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <Heading as="h2" size="md">Setup Contract</Heading>
        <div style={{ marginTop: '1rem' }}>
          <Input
            label="Contract ID"
            value={contractId}
            onChange={(e) => setContractId(e.target.value)}
            placeholder="C..."
            disabled={isInitialized}
          />
          <Button
            onClick={initContract}
            disabled={loading || isInitialized || !contractId}
            style={{ marginTop: '1rem' }}
          >
            {isInitialized ? '✅ Initialized' : 'Initialize Contract'}
          </Button>
        </div>
      </Card>

      {/* Create Rule Form */}
      {isInitialized && (
        <Card style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <Heading as="h2" size="md">Create Automation Rule</Heading>
          
          <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
            <Input
              label="Token Address"
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              placeholder="C..."
            />
            
            <Input
              label="Minimum Balance (stroops to distribute)"
              value={minBalance}
              onChange={(e) => setMinBalance(e.target.value)}
              placeholder="1000000"
              type="number"
            />
            
            <Input
              label="Interval (seconds between runs)"
              value={interval}
              onChange={(e) => setInterval(e.target.value)}
              placeholder="3600"
              type="number"
            />

            <Heading as="h3" size="sm" style={{ marginTop: '1rem' }}>Recipients (must total 100%)</Heading>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
              <Input
                label="Recipient 1 Address"
                value={recipient1}
                onChange={(e) => setRecipient1(e.target.value)}
                placeholder="G..."
              />
              <Input
                label="Basis Points"
                value={bps1}
                onChange={(e) => setBps1(e.target.value)}
                placeholder="5000"
                type="number"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
              <Input
                label="Recipient 2 Address"
                value={recipient2}
                onChange={(e) => setRecipient2(e.target.value)}
                placeholder="G..."
              />
              <Input
                label="Basis Points"
                value={bps2}
                onChange={(e) => setBps2(e.target.value)}
                placeholder="5000"
                type="number"
              />
            </div>

            <Text size="sm" style={{ color: '#666' }}>
              Note: Basis points must sum to 10,000 (100%). 5000 = 50%, 2500 = 25%, etc.
            </Text>

            <Button
              onClick={createRule}
              disabled={loading}
              variant="primary"
            >
              Create Rule
            </Button>
          </div>
        </Card>
      )}

      {/* Status Messages */}
      {message && (
        <Card style={{ padding: '1rem', marginTop: '1rem' }}>
          <Text>{message}</Text>
        </Card>
      )}
    </div>
  );
}
