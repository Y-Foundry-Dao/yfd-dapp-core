import { useEffect, useRef } from 'react';
import { useRecoilState, useRecoilValue, useRecoilValueLoadable } from 'recoil';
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
  CHAIN_SECONDS_PER_BLOCK,
  estimateFyfdAfterBlocks
} from '@utilities/variables';
import { secondsToHours } from 'date-fns';

export default function CurrentBlockHeight() {
  const { queryMsg } = useMsg();
  const { currentChainID, currentAddress } = useChainInfo();
  const currentBlockHeight = useRecoilValue(currentBlockHeightAtom);
  const yfd = useRecoilValueLoadable(selectMyYFD);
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
  const lastEstimatedBlockRef = useRef(0);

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
    if (fyfd.state !== 'hasValue') return;
    const actualFYFD = +fyfd.contents;
    setEstimatedFYFD(actualFYFD);
    lastEstimatedBlockRef.current = currentBlockHeight;
  }, [currentBlockHeight, fyfd.contents, fyfd.state, setEstimatedFYFD]);

  useEffect(() => {
    if (currentBlockHeight == 0) {
      // going to do nothing if the currentBlockHeight is empty
      return;
    }

    const lastEstimatedBlock = lastEstimatedBlockRef.current;
    let nextEstimatedFYFD = estimatedFYFD;
    if (lastEstimatedBlock > 0 && currentBlockHeight > lastEstimatedBlock) {
      const blockDelta = currentBlockHeight - lastEstimatedBlock;
      nextEstimatedFYFD = estimateFyfdAfterBlocks(estimatedFYFD, blockDelta);
      setEstimatedFYFD(nextEstimatedFYFD);
    }
    lastEstimatedBlockRef.current = currentBlockHeight;

    // add a check here to make sure the connected wallet is the same as the address in Recoil State
    // if the user has fyfd, set the hasFYFD state to true
    if (nextEstimatedFYFD > 0) {
      setHasFYFD(true);
    } else {
      // set hasFYFD to false if the user has no fyfd left
      setHasFYFD(false);
    }
    if (nextEstimatedFYFD > 0) {
      setCanVote(true);
    } else {
      setCanVote(false);
    }
    if (nextEstimatedFYFD >= +minVault && nextEstimatedFYFD > 0) {
      setCanVault(true);
    } else {
      setCanVault(false);
    }
    if (nextEstimatedFYFD >= +minGov && +minGov > 0 && nextEstimatedFYFD > 0) {
      setCanGov(true);
    } else {
      setCanGov(false);
    }
    if (
      nextEstimatedFYFD >= +minEmergency &&
      +minEmergency > 0 &&
      nextEstimatedFYFD > 0
    ) {
      setCanEmer(true);
    } else {
      setCanEmer(false);
    }
    console.log(
      'currentBlockHeight [ ' + currentChainID + ' ]: ',
      currentBlockHeight,
      '\ncurrentAddress: ',
      currentAddress,
      '\nyfd: ',
      yfd.contents,
      'actual fyfd: ',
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
    minEmergency,
    minGov,
    minVault,
    setCanEmer,
    setCanGov,
    setCanVault,
    setCanVote,
    setEstimatedFYFD,
    setHasFYFD,
    yfd.contents
  ]);
  if (currentBlockHeight) {
    return <>{currentBlockHeight}</>;
  } else {
    return <NoticeLoading />;
  }
}
