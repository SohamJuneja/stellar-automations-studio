import * as Client from 'automation_hub';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Test SDF Network ; September 2015',
  contractId: 'CA5ALHOZYCWKJ6SXPASMLLIQEKOISEKOOM3NPDORH5K4YOUZNQ6ZZIVE',
  rpcUrl,
  allowHttp: true,
  publicKey: undefined,
});
