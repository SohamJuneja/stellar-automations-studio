import { StellarWalletsKit, WalletNetwork, allowAllModules, FREIGHTER_ID } from '@creit.tech/stellar-wallets-kit';

export const kit = new StellarWalletsKit({
  network: WalletNetwork.TESTNET,
  selectedWalletId: FREIGHTER_ID,
  modules: allowAllModules(),
});

interface WalletOption {
  id: string;
  name: string;
  [key: string]: unknown;
}

export async function connectWallet(): Promise<string | null> {
  try {
    await kit.openModal({
      onWalletSelected: (option: WalletOption) => {
        kit.setWallet(option.id);
      }
    });
    const { address } = await kit.getAddress();
    return address ?? null;
  } catch (err) {
    console.error('Wallet connection error:', err);
    return null;
  }
}
