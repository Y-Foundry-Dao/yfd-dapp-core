import { useEffect, useState } from 'react';
import { useRecoilValue, useRecoilValueLoadable } from 'recoil';
import useHandleClicks from '@hooks/useHandleClicks';
import { addSeconds, format } from 'date-fns';
import {
  Text,
  Button,
  Flex,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuOptionGroup,
  MenuDivider,
  Badge,
  Box,
  Spacer,
  Divider
} from '@chakra-ui/react';
import { getChainChrono } from '@utilities/variables';
import { inputStakeYFD } from 'recoil/input/atoms';
import useHandleInputs from '@hooks/useHandleInputs';
import styles from '@scss/app.module.scss';
import { Icons } from '@var/icons';
import { selectMyYFD } from '@recoil/connected/balance/selectors';
import {
  govMaxLockTimeAtom,
  govMinLockTimeAtom
} from '@recoil/governance/parameters/atoms';
import { currentSecondsPerBlockAtom } from '@recoil/chainInfo/atoms';

const formatLockDurationDate = (
  blockDuration: number,
  secondsPerBlock: number
) => {
  return format(
    addSeconds(Date.now(), blockDuration * secondsPerBlock),
    'dd-MMM-yyyy'
  );
};

export default function LockYfdForm() {
  const myYFD = useRecoilValueLoadable(selectMyYFD);
  const balanceYFD = myYFD.state == 'hasValue' ? +myYFD.contents : 0;
  const secondsPerBlock = useRecoilValue(currentSecondsPerBlockAtom);
  const chainChrono = getChainChrono(secondsPerBlock);
  const [durationDepositYFD, setDurationDepositYFD] = useState(
    chainChrono.DEFAULT_YFD_LOCK_DURATION
  );
  const [durationDepositYFDDate, setDurationDepositYFDDate] = useState(
    formatLockDurationDate(
      chainChrono.DEFAULT_YFD_LOCK_DURATION,
      secondsPerBlock
    )
  );
  const amountStakeYFD = useRecoilValue(inputStakeYFD);
  const minLock = useRecoilValue(govMinLockTimeAtom);
  const maxLock = useRecoilValue(govMaxLockTimeAtom);
  const { handleClickStakeYFD } = useHandleClicks();
  const { handleInputStakeYFD } = useHandleInputs();

  useEffect(() => {
    setDurationDepositYFD(chainChrono.DEFAULT_YFD_LOCK_DURATION);
    setDurationDepositYFDDate(
      formatLockDurationDate(
        chainChrono.DEFAULT_YFD_LOCK_DURATION,
        secondsPerBlock
      )
    );
  }, [chainChrono.DEFAULT_YFD_LOCK_DURATION, secondsPerBlock]);

  return (
    <Flex alignItems="center" gap={0}>
      <NumberInput
        id="stake-yfd-input"
        name="stake-yfd-input"
        precision={0}
        min={1000}
        step={1000}
        max={balanceYFD}
        maxW="140px"
        inputMode="decimal"
        onChange={handleInputStakeYFD}
        value={amountStakeYFD}
        variant="primary"
      >
        <NumberInputField />
        <NumberInputStepper>
          <NumberIncrementStepper />
          <NumberDecrementStepper />
        </NumberInputStepper>
      </NumberInput>
      <Menu placement="bottom-end">
        <MenuButton as={Button} marginLeft={3}>
          {durationDepositYFDDate}
        </MenuButton>
        <MenuList>
          <MenuOptionGroup
            defaultValue={String(chainChrono.DEFAULT_YFD_LOCK_DURATION)}
          >
            <MenuDivider />
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MINIMUM}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MINIMUM,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  {formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MINIMUM,
                    secondsPerBlock
                  )}
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="red"
                    variant="solid"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    MINIMUM -95.20%
                  </Badge>
                </Box>
              </Flex>
              <Text color="red"></Text>
            </MenuItem>
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_ONE_MONTH}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_ONE_MONTH,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  <b>
                    {formatLockDurationDate(
                      chainChrono.CHAIN_BLOCK_ONE_MONTH,
                      secondsPerBlock
                    )}
                  </b>
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="blue"
                    variant="subtle"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    ONE MONTH
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_QUARTER}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_QUARTER,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  <b>
                    {formatLockDurationDate(
                      chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_QUARTER,
                      secondsPerBlock
                    )}
                  </b>
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="blue"
                    variant="subtle"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    62.5%
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
            <MenuDivider />
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_PARITY}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_PARITY,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  <b>
                    {formatLockDurationDate(
                      chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_PARITY,
                      secondsPerBlock
                    )}
                  </b>
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="green"
                    variant="solid"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                    marginLeft="25px"
                  >
                    Value Parity 100%
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_HALF}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_HALF,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  {formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_HALF,
                    secondsPerBlock
                  )}
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="blue"
                    variant="subtle"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    125%
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_THREEQUARTER}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_THREEQUARTER,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  {formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_THREEQUARTER,
                    secondsPerBlock
                  )}{' '}
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="blue"
                    variant="subtle"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    187.5%
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
            <MenuDivider />
            <MenuItem
              value={chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MAXIMUM}
              onClick={(event) => {
                setDurationDepositYFD(
                  Math.round(Number(event.currentTarget.value))
                );
                setDurationDepositYFDDate(
                  formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MAXIMUM,
                    secondsPerBlock
                  )
                );
              }}
            >
              <Flex width="full" minWidth="max-content">
                <Box>
                  {formatLockDurationDate(
                    chainChrono.CHAIN_BLOCK_FYFD_YFD_LOCK_VALUE_MAXIMUM,
                    secondsPerBlock
                  )}
                </Box>
                <Spacer />
                <Box>
                  <Badge
                    colorScheme="purple"
                    variant="solid"
                    borderRadius="full"
                    paddingLeft="10px"
                    paddingRight="10px"
                  >
                    Max Power 250%
                  </Badge>
                </Box>
              </Flex>
            </MenuItem>
          </MenuOptionGroup>
        </MenuList>
      </Menu>
      <Box>
        <Button
          as="button"
          variant="outline"
          title="Lock YFD for fYFD"
          size="sm"
          ml={'1em'}
          className={styles.buttonMinimal}
          onClick={async () => {
            return await handleClickStakeYFD(
              amountStakeYFD,
              +durationDepositYFD
            );
          }}
        >
          <span className="material-symbols-outlined">{Icons.submit}</span>
        </Button>
      </Box>
    </Flex>
  );
}
