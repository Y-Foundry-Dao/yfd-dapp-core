import { CHAIN_SECONDS_PER_BLOCK } from './variables/chrono';

export const BLOCK_TIME_SAMPLE_SIZE = 10000;

export type BlockResponse = {
  block?: {
    header?: {
      height?: string;
      time?: string;
    };
  };
};

type BlockHeader = {
  height: number;
  time: number;
};

type BlockInfoReader = (height?: number) => Promise<BlockResponse>;

const averageBlockTimeRequests: Record<string, Promise<number>> = {};

const readBlockHeader = async (
  readBlockInfo: BlockInfoReader,
  height?: number
): Promise<BlockHeader> => {
  const blockResponse = await readBlockInfo(height);
  const header = blockResponse.block?.header;
  const blockHeight = Number.parseInt(header?.height || '', 10);
  const blockTime = Date.parse(header?.time || '');

  if (!Number.isFinite(blockHeight) || !Number.isFinite(blockTime)) {
    throw new Error(`Could not parse block ${height || 'latest'}`);
  }

  return {
    height: blockHeight,
    time: blockTime
  };
};

export const getAverageSecondsPerBlock = async (
  cacheKey: string,
  readBlockInfo: BlockInfoReader,
  sampleSize = BLOCK_TIME_SAMPLE_SIZE
) => {
  if (!cacheKey) {
    return CHAIN_SECONDS_PER_BLOCK;
  }

  const scopedCacheKey = `${cacheKey}:${sampleSize}`;

  if (!averageBlockTimeRequests[scopedCacheKey]) {
    averageBlockTimeRequests[scopedCacheKey] = (async () => {
      const latestBlock = await readBlockHeader(readBlockInfo);
      const oldHeight = Math.max(1, latestBlock.height - sampleSize);
      const oldBlock = await readBlockHeader(readBlockInfo, oldHeight);
      const sampledBlocks = latestBlock.height - oldBlock.height;

      if (sampledBlocks <= 0) {
        return CHAIN_SECONDS_PER_BLOCK;
      }

      const secondsPerBlock =
        (latestBlock.time - oldBlock.time) / 1000 / sampledBlocks;

      if (!Number.isFinite(secondsPerBlock) || secondsPerBlock <= 0) {
        return CHAIN_SECONDS_PER_BLOCK;
      }

      return secondsPerBlock;
    })().catch((error) => {
      delete averageBlockTimeRequests[scopedCacheKey];
      throw error;
    });
  }

  return averageBlockTimeRequests[scopedCacheKey];
};
