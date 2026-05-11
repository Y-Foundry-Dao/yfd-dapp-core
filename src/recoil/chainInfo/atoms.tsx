import { atom } from 'recoil';
import { CHAIN_SECONDS_PER_BLOCK } from '@utilities/variables/chrono';

const currentBlockIntervalAtom = atom({
  key: 'currentBlockIntervalAtom',
  default: 6000
});

const currentSecondsPerBlockAtom = atom({
  key: 'currentSecondsPerBlockAtom',
  default: CHAIN_SECONDS_PER_BLOCK
});

const currentBlockHeightAtom = atom({
  key: 'currentBlockHeightAtom',
  default: 0
});

const currentChainIDAtom = atom({
  key: 'currentChainIDAtom',
  default: ''
});

const currentContractForgeAtom = atom({
  key: 'currentContractForgeAtom',
  default: ''
});

const currentContractGovTokenAtom = atom({
  key: 'currentContractGovTokenAtom',
  default: ''
});
export {
  currentBlockIntervalAtom,
  currentSecondsPerBlockAtom,
  currentBlockHeightAtom,
  currentChainIDAtom,
  currentContractForgeAtom,
  currentContractGovTokenAtom
};
