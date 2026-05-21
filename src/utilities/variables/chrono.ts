// cronological data
//export const CRONO_SECONDS_IN_TWO_YEAR = 31556952 * 2; // 63113904 // actual seconds
export const CRONO_SECONDS_IN_TWO_WEEK = 60 * 60 * 24 * 7 * 2;
export const CRONO_SECONDS_IN_ONE_MONTH = CRONO_SECONDS_IN_TWO_WEEK * 2;
export const CRONO_SECONDS_IN_THREE_MONTH = CRONO_SECONDS_IN_ONE_MONTH * 3;
export const CRONO_SECONDS_IN_SIX_MONTH = CRONO_SECONDS_IN_ONE_MONTH * 6;
export const CRONO_SECONDS_IN_ONE_YEAR = CRONO_SECONDS_IN_ONE_MONTH * 12;
export const CRONO_SECONDS_IN_EIGHTEEN_MONTH = CRONO_SECONDS_IN_ONE_MONTH * 18;
export const CRONO_SECONDS_IN_TWO_YEAR = 63072000; // what we're using to match contract cap of 10512000 blocks
export const CRONO_SECONDS_YFD_MAX_LOCK = CRONO_SECONDS_IN_TWO_YEAR;

// date text
export const DATE_TWO_WEEK = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK
);
export const DATE_ONE_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 2
);
export const DATE_TWO_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 4
);
export const DATE_THREE_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 6
);
export const DATE_SIX_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 12
);
export const DATE_NINE_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 18
);
export const DATE_EIGHTEEN_MONTH = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 36
);
export const DATE_ONE_YEAR = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_WEEK * 24
);
export const DATE_TWO_YEAR = new Date(
  Date.now() + 1000 * CRONO_SECONDS_IN_TWO_YEAR
);

// blockchain specific variables
export const CHAIN_SECONDS_PER_BLOCK = 6;
const normalizeSecondsPerBlock = (secondsPerBlock: number) => {
  return Number.isFinite(secondsPerBlock) && secondsPerBlock > 0
    ? secondsPerBlock
    : CHAIN_SECONDS_PER_BLOCK;
};

export const calculateAverageSecondsPerBlock = (
  latestBlockTime: string | number | Date,
  previousBlockTime: string | number | Date,
  blockDelta: number
) => {
  const latestTime = new Date(latestBlockTime).getTime();
  const previousTime = new Date(previousBlockTime).getTime();
  if (
    !Number.isFinite(latestTime) ||
    !Number.isFinite(previousTime) ||
    !Number.isFinite(blockDelta) ||
    blockDelta <= 0 ||
    latestTime <= previousTime
  ) {
    return CHAIN_SECONDS_PER_BLOCK;
  }
  return (latestTime - previousTime) / 1000 / blockDelta;
};

export const CHAIN_BLOCK_TWO_WEEK =
  CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK;
export const CHAIN_BLOCK_ONE_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 2;
export const CHAIN_BLOCK_TWO_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 4;
export const CHAIN_BLOCK_THREE_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 6;
export const CHAIN_BLOCK_SIX_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 12;
export const CHAIN_BLOCK_NINE_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 18;
export const CHAIN_BLOCK_EIGHTEEN_MONTH =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 36;
export const CHAIN_BLOCK_ONE_YEAR =
  (CRONO_SECONDS_IN_TWO_WEEK / CHAIN_SECONDS_PER_BLOCK) * 24;
export const CHAIN_BLOCK_TWO_YEAR =
  CRONO_SECONDS_IN_TWO_YEAR / CHAIN_SECONDS_PER_BLOCK;
export const CHAIN_BLOCK_YFD_MAX_LOCK = CHAIN_BLOCK_TWO_YEAR; //10512000

// YFD locking data
export const FYFD_MULTIPLIER_MAX_LOCK = 2.5;
export const FYFD_MULTIPLIER_THREEQUARTER_LOCK = 1.875;
export const FYFD_MULTIPLIER_PARITY_LOCK = 1;
export const FYFD_MULTIPLIER_HALF_LOCK = 1.25;
export const FYFD_MULTIPLIER_QUARTER_LOCK = 0.625;
export const FYFD_MULTIPLIER_MIN_LOCK = 0.048;

// chronological
export const CRONO_FYFD_YFD_LOCK_VALUE_MINIMUM =
  FYFD_MULTIPLIER_MIN_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

// decay rate per block
export const FYFD_LOCK_DECAY_RATE =
  FYFD_MULTIPLIER_MIN_LOCK / CRONO_FYFD_YFD_LOCK_VALUE_MINIMUM;

export const CRONO_FYFD_YFD_LOCK_VALUE_QUARTER =
  FYFD_MULTIPLIER_QUARTER_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

export const CRONO_FYFD_YFD_LOCK_VALUE_PARITY =
  FYFD_MULTIPLIER_PARITY_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

export const CRONO_FYFD_YFD_LOCK_VALUE_HALF =
  FYFD_MULTIPLIER_HALF_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

export const CRONO_FYFD_YFD_LOCK_VALUE_THREEQUARTER =
  FYFD_MULTIPLIER_THREEQUARTER_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

export const CRONO_FYFD_YFD_LOCK_VALUE_MAXIMUM =
  FYFD_MULTIPLIER_MAX_LOCK /
  (FYFD_MULTIPLIER_MAX_LOCK / CRONO_SECONDS_YFD_MAX_LOCK);

// date strings
export const DATE_FYFD_YFD_LOCK_VALUE_MINIMUM = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_MINIMUM
);
export const DATE_FYFD_YFD_LOCK_VALUE_QUARTER = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_QUARTER
);
export const DATE_FYFD_YFD_LOCK_VALUE_PARITY = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_PARITY
);
export const DATE_FYFD_YFD_LOCK_VALUE_HALF = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_HALF
);
export const DATE_FYFD_YFD_LOCK_VALUE_THREEQUARTER = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_THREEQUARTER
);
export const DATE_FYFD_YFD_LOCK_VALUE_MAXIMUM = new Date(
  Date.now() + 1000 * CRONO_FYFD_YFD_LOCK_VALUE_MAXIMUM
);

//chain blocks
export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MINIMUM = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_MINIMUM / CHAIN_SECONDS_PER_BLOCK
);

export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_QUARTER = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_QUARTER / CHAIN_SECONDS_PER_BLOCK
);

export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_PARITY = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_PARITY / CHAIN_SECONDS_PER_BLOCK
);

export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_HALF = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_HALF / CHAIN_SECONDS_PER_BLOCK
);

export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_THREEQUARTER = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_THREEQUARTER / CHAIN_SECONDS_PER_BLOCK
);

export const CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MAXIMUM = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_MAXIMUM / CHAIN_SECONDS_PER_BLOCK
);

// default values
export const DEFAULT_YFD_LOCK_DURATION = Math.floor(
  CRONO_FYFD_YFD_LOCK_VALUE_PARITY / CHAIN_SECONDS_PER_BLOCK
); // for UI use only
export const DEFAULT_YFD_LOCK_DURATION_DATE = new Date(
  Date.now() + 1000 * DEFAULT_YFD_LOCK_DURATION * CHAIN_SECONDS_PER_BLOCK
);

export const getChainChrono = (
  secondsPerBlock: number = CHAIN_SECONDS_PER_BLOCK
) => {
  const normalizedSecondsPerBlock = normalizeSecondsPerBlock(secondsPerBlock);
  const chainBlockTwoWeek =
    CRONO_SECONDS_IN_TWO_WEEK / normalizedSecondsPerBlock;
  const chainBlockOneMonth = chainBlockTwoWeek * 2;
  const chainBlockTwoMonth = chainBlockTwoWeek * 4;
  const chainBlockThreeMonth = chainBlockTwoWeek * 6;
  const chainBlockSixMonth = chainBlockTwoWeek * 12;
  const chainBlockNineMonth = chainBlockTwoWeek * 18;
  const chainBlockEighteenMonth = chainBlockTwoWeek * 36;
  const chainBlockOneYear = chainBlockTwoWeek * 24;
  const chainBlockTwoYear =
    CRONO_SECONDS_IN_TWO_YEAR / normalizedSecondsPerBlock;
  const chainBlockFyfdYfdLockValueMinimum = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_MINIMUM / normalizedSecondsPerBlock
  );
  const chainBlockFyfdYfdLockValueQuarter = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_QUARTER / normalizedSecondsPerBlock
  );
  const chainBlockFyfdYfdLockValueParity = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_PARITY / normalizedSecondsPerBlock
  );
  const chainBlockFyfdYfdLockValueHalf = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_HALF / normalizedSecondsPerBlock
  );
  const chainBlockFyfdYfdLockValueThreeQuarter = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_THREEQUARTER / normalizedSecondsPerBlock
  );
  const chainBlockFyfdYfdLockValueMaximum = Math.floor(
    CRONO_FYFD_YFD_LOCK_VALUE_MAXIMUM / normalizedSecondsPerBlock
  );

  return {
    CHAIN_SECONDS_PER_BLOCK: normalizedSecondsPerBlock,
    CHAIN_BLOCK_TWO_WEEK: chainBlockTwoWeek,
    CHAIN_BLOCK_ONE_MONTH: chainBlockOneMonth,
    CHAIN_BLOCK_TWO_MONTH: chainBlockTwoMonth,
    CHAIN_BLOCK_THREE_MONTH: chainBlockThreeMonth,
    CHAIN_BLOCK_SIX_MONTH: chainBlockSixMonth,
    CHAIN_BLOCK_NINE_MONTH: chainBlockNineMonth,
    CHAIN_BLOCK_EIGHTEEN_MONTH: chainBlockEighteenMonth,
    CHAIN_BLOCK_ONE_YEAR: chainBlockOneYear,
    CHAIN_BLOCK_TWO_YEAR: chainBlockTwoYear,
    CHAIN_BLOCK_YFD_MAX_LOCK: chainBlockTwoYear,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MINIMUM: chainBlockFyfdYfdLockValueMinimum,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_QUARTER: chainBlockFyfdYfdLockValueQuarter,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_PARITY: chainBlockFyfdYfdLockValueParity,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_HALF: chainBlockFyfdYfdLockValueHalf,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_THREEQUARTER:
      chainBlockFyfdYfdLockValueThreeQuarter,
    CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MAXIMUM: chainBlockFyfdYfdLockValueMaximum,
    DEFAULT_YFD_LOCK_DURATION: Math.floor(
      CRONO_FYFD_YFD_LOCK_VALUE_PARITY / normalizedSecondsPerBlock
    )
  };
};
