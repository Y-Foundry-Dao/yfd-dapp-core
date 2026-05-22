import { useCallback, useEffect } from 'react';
import {
  useRecoilState,
  useSetRecoilState,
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
  const { currentAddress } = useChainInfo();
  const currentBlockHeight = useRecoilValue(currentBlockHeightAtom);
  const refreshYFD = useRecoilRefresher_UNSTABLE(selectMyYFD);
  const refreshFYFD = useRecoilRefresher_UNSTABLE(selectMyFYFD);
  const fyfd = useRecoilValueLoadable(selectMyFYFD);
  const forge = useRecoilValue(currentContractForgeAtom);
  const setCanVote = useSetRecoilState(addressCanVoteAtom);
  const setCanVault = useSetRecoilState(addressCanProposeVaultAtom);
  const setCanGov = useSetRecoilState(addressCanProposeGovAtom);
  const setCanEmer = useSetRecoilState(addressCanProposeEmergencyAtom);
  const setHasFYFD = useSetRecoilState(addressHasFYFDAtom);
  const setEstimatedFYFD = useSetRecoilState(estimatedFyfdConnectedAtom);
  const [minVault, setMinFYFDVaultProp] = useRecoilState(minFYFDVaultPropAtom);
  const [minGov, setMinFYFDGovProp] = useRecoilState(minFYFDGovPropAtom);
  const [minEmergency, setMinFYFDEmergencyProp] = useRecoilState(
    minFYFDEmergencyPropAtom
  );

  const resetWalletDerivedState = useCallback(() => {
    setHasFYFD(false);
    setCanVote(false);
    setCanVault(false);
    setCanGov(false);
    setCanEmer(false);
    setEstimatedFYFD(0);
  }, [
    setCanEmer,
    setCanGov,
    setCanVault,
    setCanVote,
    setEstimatedFYFD,
    setHasFYFD
  ]);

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
    if (!currentAddress) {
      resetWalletDerivedState();
      return;
    }
    refreshYFD();
    refreshFYFD();
  }, [currentAddress, refreshFYFD, refreshYFD, resetWalletDerivedState]);

  useEffect(() => {
    if (currentBlockHeight == 0 || !currentAddress) {
      return;
    }
    refreshFYFD();
    setEstimatedFYFD((previousEstimatedFYFD) => {
      if (previousEstimatedFYFD <= 0) {
        return previousEstimatedFYFD;
      }
      const decay = FYFD_LOCK_DECAY_RATE * previousEstimatedFYFD;
      return previousEstimatedFYFD - decay;
    });
  }, [currentAddress, currentBlockHeight, refreshFYFD, setEstimatedFYFD]);

  useEffect(() => {
    if (!currentAddress || fyfd.state === 'hasError') {
      resetWalletDerivedState();
      return;
    }

    // The selectMyFYFD selector keys off the connected address; while the
    // refresh is in flight fyfd.contents still reflects the previous wallet,
    // so skip the permission updates until the selector resolves to a value
    // for the current address (#130).
    if (fyfd.state !== 'hasValue') {
      return;
    }

    const fyfdBalance = +fyfd.contents;
    // if the user has fyfd, set the hasFYFD state to true
    if (fyfdBalance > 0) {
      setHasFYFD(true);
    } else {
      // set hasFYFD to false if the user has no fyfd left
      setHasFYFD(false);
    }
    if (fyfdBalance > 0) {
      setCanVote(true);
    } else {
      setCanVote(false);
    }
    if (fyfdBalance >= +minVault && fyfdBalance > 0) {
      setCanVault(true);
    } else {
      setCanVault(false);
    }
    if (fyfdBalance >= +minGov && +minGov > 0 && fyfdBalance > 0) {
      setCanGov(true);
    } else {
      setCanGov(false);
    }
    if (fyfdBalance >= +minEmergency && +minEmergency > 0 && fyfdBalance > 0) {
      setCanEmer(true);
    } else {
      setCanEmer(false);
    }
  }, [
    currentAddress,
    currentBlockHeight,
    fyfd.contents,
    fyfd.state,
    minEmergency,
    minGov,
    minVault,
    resetWalletDerivedState,
    setCanEmer,
    setCanGov,
    setCanVault,
    setCanVote,
    setHasFYFD
  ]);
  if (currentBlockHeight) {
    return <>{currentBlockHeight}</>;
  } else {
    return <NoticeLoading />;
  }
}
