import { useEffect } from 'react';
import { useRecoilState, useSetRecoilState } from 'recoil';
import {
  currentBlockIntervalAtom,
  currentBlockHeightAtom,
  currentChainIDAtom,
  currentSecondsPerBlockAtom,
  currentContractForgeAtom,
  currentContractGovTokenAtom
} from '@recoil/chainInfo/atoms';
import { useLCDClient, useWallet } from '@terra-money/wallet-provider';
import getChainDeploy from '@utilities/getValues';
import { addressConnectedAtom } from '@recoil/connected/address/atoms';
import { getAverageSecondsPerBlock } from '@utilities/chainBlockTime';
import { CHAIN_SECONDS_PER_BLOCK } from '@utilities/variables/chrono';

const useChainInfo = () => {
  const lcd = useLCDClient();
  const chainID = 'pisco-1';
  const { status, wallets } = useWallet();

  const [currentBlockHeight, setCurrentBlockHeight] = useRecoilState<any>(
    currentBlockHeightAtom
  );
  const setCurrentBlockInterval = useSetRecoilState(currentBlockIntervalAtom);
  const setCurrentSecondsPerBlock = useSetRecoilState(
    currentSecondsPerBlockAtom
  );
  const [currentChainID, setCurrentChainID] =
    useRecoilState<string>(currentChainIDAtom);
  const [currentAddress, setCurrentAddress] =
    useRecoilState<string>(addressConnectedAtom);
  const [currentContractForge, setCurrentContractForge] =
    useRecoilState<string>(currentContractForgeAtom);
  const [currentContractGovToken, setCurrentContractGovToken] =
    useRecoilState<string>(currentContractGovTokenAtom);

  const getCurrentChainID = () => {
    const currentChainID = chainID;
    return currentChainID;
  };
  const setCurrentChainIDToState = async () => {
    const currentChainID = await getCurrentChainID();
    setCurrentChainID(currentChainID);
  };

  const getCurrentAddress = async (chain: string = currentChainID) => {
    if (status !== 'WALLET_CONNECTED') return;
    const currentAddress = wallets[0].addresses[chain];
    return currentAddress;
  };

  const setCurrentAddressToState = async (chain: string = currentChainID) => {
    const currentAddress = await getCurrentAddress(chain);
    if (currentAddress) {
      setCurrentAddress(currentAddress);
    }
    return currentAddress;
  };

  const getCurrentContractForge = (chain: string = currentChainID) => {
    const contractForge = String(getChainDeploy(chain, 'forge'));
    return contractForge;
  };
  const setCurrentContractForgeToState = (chain: string = currentChainID) => {
    const contractForge = getCurrentContractForge(chain);
    setCurrentContractForge(contractForge);
  };
  const getCurrentContractGovToken = (chain: string = currentChainID) => {
    const contractGovToken = String(getChainDeploy(chain, 'token'));
    return contractGovToken;
  };

  const setCurrentContractGovTokenToState = (
    chain: string = currentChainID
  ) => {
    const contractGovToken = getCurrentContractGovToken(chain);
    setCurrentContractGovToken(contractGovToken);
  };

  const getCurrentSecondsPerBlock = async (chain: string) => {
    try {
      return await getAverageSecondsPerBlock(chain, (height?: number) =>
        lcd.tendermint.blockInfo(chain, height)
      );
    } catch (error) {
      console.warn('error in getCurrentSecondsPerBlock: ', error);
      return CHAIN_SECONDS_PER_BLOCK;
    }
  };

  const setCurrentBlockTimingToState = async (chain: string) => {
    const secondsPerBlock = await getCurrentSecondsPerBlock(chain);
    const blockInterval = secondsPerBlock * 1000;

    setCurrentSecondsPerBlock(secondsPerBlock);
    setCurrentBlockInterval(blockInterval);
    return blockInterval;
  };

  const getCurrentBlockHeight = async (chain: string) => {
    // also collectable here: https://lcd.terra.dev/blocks/latest
    // https://pisco-lcd.terra.dev/blocks/latest
    try {
      const newBlockHeight = Number.parseInt(
        (await lcd.tendermint.blockInfo(chain)).block.header.height
      );
      return newBlockHeight;
    } catch (error) {
      console.error('error in getCurrentBlockHeight: ', error);
      return '';
    }
  };

  const setCurrentBlockHeightToState = async (
    chain: string = currentChainID
  ) => {
    const blockHeight = await getCurrentBlockHeight(chain);
    if (blockHeight == undefined || blockHeight == '') {
      console.warn('blockHeight returned as undefined');
    } else {
      setCurrentBlockHeight(blockHeight);
    }
  };

  useEffect(() => {
    const chain = getCurrentChainID();
    let interval: ReturnType<typeof setInterval> | undefined;
    let unmounted = false;

    setCurrentChainIDToState();
    setCurrentContractGovTokenToState(chain);
    setCurrentContractForgeToState(chain);
    setCurrentAddressToState(chain);

    const initializeBlockState = async () => {
      const blockInterval = await setCurrentBlockTimingToState(chain);
      await setCurrentBlockHeightToState(chain);

      if (unmounted) {
        return;
      }

      interval = setInterval(async () => {
        return setCurrentBlockHeightToState(chain);
      }, blockInterval);
    };

    initializeBlockState();

    return () => {
      unmounted = true;
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return {
    currentBlockHeight,
    currentChainID,
    currentContractForge,
    currentContractGovToken,
    currentAddress
  };
};

export default useChainInfo;
