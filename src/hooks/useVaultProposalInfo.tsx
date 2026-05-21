import { useEffect, useState } from 'react';
import { useRecoilValue } from 'recoil';
import {
  currentBlockHeightAtom,
  currentSecondsPerBlockAtom
} from 'recoil/chainInfo/atoms';
import { add, formatDuration, intervalToDuration } from 'date-fns';

const useVaultProposalInfo = ({ vaultProposalInfo }: any) => {
  const [blocksUntilVoteClosed, setBlocksUntilVoteClosed] = useState(0);
  const [timeUntilVoteClosed, setTimeUntilVoteClosed] = useState<any>('');

  const closingBlock = vaultProposalInfo.closing_block;
  const currentBlockHeight = useRecoilValue(currentBlockHeightAtom);
  const secondsPerBlock = useRecoilValue(currentSecondsPerBlockAtom);
  useEffect(() => {
    const blocks = currentBlockHeight ? closingBlock - currentBlockHeight : 0;
    setBlocksUntilVoteClosed(blocks);
  }, [closingBlock, currentBlockHeight]);

  useEffect(() => {
    if (blocksUntilVoteClosed <= 0) {
      setTimeUntilVoteClosed('Voting Time Ended');
      return;
    }

    const currentDate = Date.now();
    const secondsUntilVoteClose = blocksUntilVoteClosed * secondsPerBlock;
    const voteClosedAt = add(currentDate, { seconds: secondsUntilVoteClose });
    const durationUntilVoteClosed = intervalToDuration({
      start: currentDate,
      end: voteClosedAt
    });
    setTimeUntilVoteClosed(formatDuration(durationUntilVoteClosed));
  }, [blocksUntilVoteClosed, secondsPerBlock]);

  return {
    blocksUntilVoteClosed,
    timeUntilVoteClosed
  };
};

export default useVaultProposalInfo;
