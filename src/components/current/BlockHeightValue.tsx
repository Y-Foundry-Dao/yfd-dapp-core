import { useEffect, useRef } from 'react';
import {
  useRecoilState,
  useRecoilValue,
  useRecoilValueLoadable,
  useRecoilRefresher_UNSTABLE
} from 'recoil';
import {
  currentBlockHeightAtom,
  currentContractForgeAtom
} from '@recoil/chainInfo/atoms';
import {
  addressHasFYFDAtom,
  addressCanVoteAtom,
  addressCanProposeGovAtom,
  addressCanProposeVaultAtom,
  addressCanProposeEmergencyAtom,
  estimatedFyfdConnectedAtom
} from '@recoil/connected/address/atoms';
import { selectMyFYFD, selectMyYFD } from '@recoil/connected/balance/selectors';
import {
  minFYFDEmergencyPropAtom,
  minFYFDGovPropAtom,
  minFYFDVaultPropAtom,
  govFundRatioAtom,
  govMinLockTimeAtom,
  govMaxLockTimeAtom
} from '@recoil/governance/parameters/atoms';
import useChainInfo from '@hooks/useChainInfo';
import NoticeLoading from '../NoticeLoading';
import queryGovernanceParameter from '@utilities/messagesQuery/forge/queryGovernanceParameter';
import useMsg from '@hooks/useMsg';
import {
  FYFD_LOCK_DECAY_RATE,
  CHAIN_SECONDS_PER_BLOCK
} from '@utilities/variables';
import { secondsToHours } from 'date-fns';

export default function CurrentBlockHeight() {
  const { queryMsg } = useMsg();
  const { currentChainID, currentAddress } = useChainInfo();
  const currentBlockHeight = useRecoilValue(currentBlockHeightAtom);
  const yfd = useRecoilValueLoadable(selectMyYFD);
  const refreshFYFD = useRecoilRefresher_UNSTABLE(selectMyFYFD);
  const fyfd = useRecoilValueLoadable(selectMyFYFD);
  const forge = useRecoilValue(currentContractForgeAtom);
  const [canVote, setCanVote] = useRecoilState(addressCanVoteAtom);
  const [canVault, setCanVault] = useRecoilState(addressCanProposeVaultAtom);
  const [canGov, setCanGov] = useRecoilState(addressCanProposeGovAtom);
  const [canEmer, setCanEmer] = useRecoilState(addressCanProposeEmergencyAtom);
  const [hasFYFD, setHasFYFD] = useRecoilState(addressHasFYFDAtom);
  const [estimatedFYFD, setEstimatedFYFD] = useRecoilState(
    estimatedFyfdConnectedAtom
  );
  const [minVault, setMinFYFDVaultProp] = useRecoilState(minFYFDVaultPropAtom);
  const [minGov, setMinFYFDGovProp] = useRecoilState(minFYFDGovPropAtom);
  const [minEmergency, setMinFYFDEmergencyProp] = useRecoilState(
    minFYFDEmergencyPropAtom
  );
  const lastEstimatedBlock = useRef<number | null>(null);
  const lastSyncedBlock = useRef<number | null>(null);
  const lastSyncedFYFD = useRef<number | null>(null);
  const estimatedDecayPerBlock = useRef<number>(0);
  const currentBlockHeightRef = useRef<number>(0);
  const hasRequestedDecaySample = useRef<boolean>(false);

  // Governance Parameters

  /*"$YFD to fYFD Funding Ratio",
  "For determining the ratio of $YFD value for each fYFD that provides the \
  individual’s funding limit for vault proposals (as a Strategist or Booster)",*/
  const [govFundRatio, setGovFundRatio] = useRecoilState(govFundRatioAtom);
  useEffect(() => {
    const qFundRatio = queryGovernanceParameter('FundingRatio');
    async function getData() {
      const rFundRatio = await queryMsg(forge, qFundRatio);
      if (
        rFundRatio !== undefined &&
        rFundRatio['parameter_type']['percent']['value'] != govFundRatio
      ) {
        const result = rFundRatio['parameter_type']['percent']['value'];
        setGovFundRatio(result);
      }
    }
    console.log('YFD to fYFD Funding Ratio:', +govFundRatio * 100, '%');
    getData().then((res) => res);
  }, [forge, govFundRatio, setGovFundRatio]);

  // "$YFD Maximum Lock Time",
  const [govMaxLockTime, setGovMaxLockTime] =
    useRecoilState(govMaxLockTimeAtom);
  useEffect(() => {
    const qMaxLockTime = queryGovernanceParameter('MaxLockTime');
    async function getData() {
      const rMaxLockTime = await queryMsg(forge, qMaxLockTime);
      if (
        rMaxLockTime !== undefined &&
        rMaxLockTime['parameter_type']['block_height']['value'] !=
          govMaxLockTime
      ) {
        setGovMaxLockTime(
          rMaxLockTime['parameter_type']['block_height']['value']
        );
      }
    }
    getData().then((res) => res);
    console.log(
      'Max Lock Time (hours):',
      secondsToHours(+govMaxLockTime * CHAIN_SECONDS_PER_BLOCK) / 24,
      'days'
    );
  }, [forge, govMaxLockTime, setGovMaxLockTime]);

  // "$YFD Minimum Lock Time"
  const [govMinLockTime, setGovMinLockTime] =
    useRecoilState(govMinLockTimeAtom);
  useEffect(() => {
    const qMinLockTime = queryGovernanceParameter('MinLockTime');
    async function getData() {
      const rMinLockTime = await queryMsg(forge, qMinLockTime);
      if (
        rMinLockTime !== undefined &&
        rMinLockTime['parameter_type']['block_height']['value'] !=
          govMinLockTime
      ) {
        setGovMinLockTime(
          rMinLockTime['parameter_type']['block_height']['value']
        );
      }
    }
    getData().then((res) => res);
    console.log(
      'Min Lock Time (hours):',
      secondsToHours(+govMinLockTime * CHAIN_SECONDS_PER_BLOCK) / 24,
      'days'
    );
  }, [forge, govMinLockTime, setGovMinLockTime]);

  useEffect(() => {
    const qEmerg = queryGovernanceParameter('fYFD_EmergencyProposalMin');
    async function getData() {
      const rEmerg = await queryMsg(forge, qEmerg);
      if (
        rEmerg !== undefined &&
        rEmerg['parameter_type']['integer']['value'] != minEmergency
      ) {
        setMinFYFDEmergencyProp(rEmerg['parameter_type']['integer']['value']);
      }
    }
    getData().then((res) => res);
  }, [forge, minEmergency, setMinFYFDEmergencyProp]);

  useEffect(() => {
    async function getData() {
      const qVault = queryGovernanceParameter('fYFD_VaultProposalMin');
      const qGov = queryGovernanceParameter('fYFD_GovernanceProposalMin');
      const rVault = await queryMsg(forge, qVault);
      const rGov = await queryMsg(forge, qGov);
      if (rVault === undefined || rGov === undefined) return;
      setMinFYFDVaultProp(rVault['parameter_type']['integer']['value']);
      setMinFYFDGovProp(rGov['parameter_type']['integer']['value']);
    }
    getData().then((res) => res);
  }, [forge, minGov, minVault, setMinFYFDGovProp, setMinFYFDVaultProp]);

  useEffect(() => {
    currentBlockHeightRef.current = currentBlockHeight;
  }, [currentBlockHeight]);

  useEffect(() => {
    const syncedBlock = currentBlockHeightRef.current;
    if (syncedBlock === 0 || fyfd.state !== 'hasValue') {
      return;
    }
    const syncedFYFD = Number(fyfd.contents);
    if (!Number.isFinite(syncedFYFD)) {
      return;
    }

    if (
      lastSyncedFYFD.current === null ||
      syncedFYFD > lastSyncedFYFD.current
    ) {
      estimatedDecayPerBlock.current = 0;
      hasRequestedDecaySample.current = false;
    }

    if (
      lastSyncedBlock.current !== null &&
      lastSyncedFYFD.current !== null &&
      syncedBlock > lastSyncedBlock.current
    ) {
      const blockDelta = syncedBlock - lastSyncedBlock.current;
      const fyfdDelta = lastSyncedFYFD.current - syncedFYFD;
      if (fyfdDelta >= 0) {
        estimatedDecayPerBlock.current = fyfdDelta / blockDelta;
      }
    }

    lastSyncedBlock.current = syncedBlock;
    lastSyncedFYFD.current = syncedFYFD;
    lastEstimatedBlock.current = syncedBlock;
    setEstimatedFYFD(Math.max(syncedFYFD, 0));
  }, [fyfd.contents, fyfd.state, setEstimatedFYFD]);

  useEffect(() => {
    lastEstimatedBlock.current = null;
    lastSyncedBlock.current = null;
    lastSyncedFYFD.current = null;
    estimatedDecayPerBlock.current = 0;
    hasRequestedDecaySample.current = false;
    setEstimatedFYFD(0);
    if (currentAddress !== '') {
      refreshFYFD();
    }
  }, [currentAddress, refreshFYFD, setEstimatedFYFD]);

  useEffect(() => {
    if (currentBlockHeight === 0) {
      return;
    }

    if (lastEstimatedBlock.current === null) {
      lastEstimatedBlock.current = currentBlockHeight;
      if (fyfd.state !== 'hasValue') {
        refreshFYFD();
      }
      return;
    }

    const blockDelta = currentBlockHeight - lastEstimatedBlock.current;
    if (blockDelta <= 0) {
      return;
    }

    const fallbackDecay = estimatedFYFD * FYFD_LOCK_DECAY_RATE;
    const decayPerBlock = estimatedDecayPerBlock.current || fallbackDecay;
    const nextEstimatedFYFD = Math.max(
      estimatedFYFD - decayPerBlock * blockDelta,
      0
    );

    setEstimatedFYFD(nextEstimatedFYFD);
    lastEstimatedBlock.current = currentBlockHeight;

    if (
      estimatedDecayPerBlock.current === 0 &&
      !hasRequestedDecaySample.current &&
      lastSyncedBlock.current !== null &&
      currentBlockHeight > lastSyncedBlock.current &&
      estimatedFYFD > 0
    ) {
      hasRequestedDecaySample.current = true;
      refreshFYFD();
    }
  }, [
    currentBlockHeight,
    estimatedFYFD,
    fyfd.state,
    refreshFYFD,
    setEstimatedFYFD
  ]);

  useEffect(() => {
    if (estimatedFYFD > 0) {
      setHasFYFD(true);
      setCanVote(true);
    } else {
      setHasFYFD(false);
      setCanVote(false);
    }
    if (estimatedFYFD >= +minVault && estimatedFYFD > 0) {
      setCanVault(true);
    } else {
      setCanVault(false);
    }
    if (estimatedFYFD >= +minGov && +minGov > 0 && estimatedFYFD > 0) {
      setCanGov(true);
    } else {
      setCanGov(false);
    }
    if (
      estimatedFYFD >= +minEmergency &&
      +minEmergency > 0 &&
      estimatedFYFD > 0
    ) {
      setCanEmer(true);
    } else {
      setCanEmer(false);
    }
  }, [
    estimatedFYFD,
    minEmergency,
    minGov,
    minVault,
    setCanEmer,
    setCanGov,
    setCanVault,
    setCanVote,
    setHasFYFD
  ]);

  useEffect(() => {
    console.log(
      'currentBlockHeight [ ' + currentChainID + ' ]: ',
      currentBlockHeight,
      '\ncurrentAddress: ',
      currentAddress,
      '\nyfd: ',
      yfd.contents,
      'fyfd: ',
      fyfd.contents,
      'estimatedFYFD: ',
      estimatedFYFD,
      '\nhasFYFD: ',
      hasFYFD,
      'canVote: ',
      canVote,
      'canVault: ',
      canVault,
      'canGov: ',
      canGov,
      'canEmer: ',
      canEmer
    );
  }, [
    canEmer,
    canGov,
    canVault,
    canVote,
    currentAddress,
    currentBlockHeight,
    currentChainID,
    estimatedFYFD,
    fyfd.contents,
    hasFYFD,
    yfd.contents
  ]);
  if (currentBlockHeight) {
    return <>{currentBlockHeight}</>;
  } else {
    return <NoticeLoading />;
  }
}
