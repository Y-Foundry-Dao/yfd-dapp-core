import { useEffect } from 'react';
import { useWallet, WalletStatus } from '@terra-money/use-wallet';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { Menu } from '@chakra-ui/react';
import {
  addressStatusAtom,
  addressConnectedAtom
} from '@recoil/connected/address/atoms';

import ObjectConnectWallet from '@components/ConnectWallet/Object';
import MenuInitializing from './menu/Initializing';
import MenuConnected from './menu/Connected';
import { currentChainIDAtom } from '@recoil/chainInfo/atoms';

// set the wallet status to recoil and check the extention/address status to determine which menu to show
export default function WalletConnect() {
  const { status, network, wallets } = useWallet();
  const setAddressStatus = useSetRecoilState(addressStatusAtom);
  const setAddressConnected = useSetRecoilState(addressConnectedAtom);
  const currentChainID = useRecoilValue(currentChainIDAtom);
  const currentAddress = useRecoilValue(addressConnectedAtom);

  useEffect(() => {
    setAddressStatus(status);
    // Clear the connected address when the wallet disconnects so downstream
    // consumers don't keep showing stale data for the previous account (#130).
    if (status !== WalletStatus.WALLET_CONNECTED || wallets.length === 0) {
      setAddressConnected('');
      return;
    }
    // Re-derive the address from the active wallet for the current chain. The
    // dependency on currentChainID makes the connected address refresh when
    // the user switches chains, and the dependency on wallets makes it refresh
    // when the extension swaps to a different account.
    const nextAddress = wallets[0].addresses[currentChainID];
    if (nextAddress && nextAddress !== currentAddress) {
      setAddressConnected(nextAddress);
      console.log('current Address: ', nextAddress);
    }
  }, [
    network,
    setAddressStatus,
    wallets,
    status,
    setAddressConnected,
    currentChainID,
    currentAddress
  ]);

  return (
    <>
      <Menu placement="bottom-end">
        {status === WalletStatus.INITIALIZING && <MenuInitializing />}
        {status === WalletStatus.WALLET_NOT_CONNECTED && (
          <ObjectConnectWallet />
        )}
        {status === WalletStatus.WALLET_CONNECTED && <MenuConnected />}
      </Menu>
    </>
  );
}
