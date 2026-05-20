import {
  Heading,
  Accordion,
  Flex,
  Box,
  useDisclosure,
  Spacer,
  Text
} from '@chakra-ui/react';
import ListItem from './Item';
import ProposalModal from '@features/proposal/modal';
import CreateGov from './ButtonCreate';

export default function List({ items }: { items: string[] }) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Flex w="100%">
        <Box>
          <Heading size="md">Active Governance Parameters</Heading>
        </Box>
        <Spacer />
        <Box>
          <CreateGov onOpen={onOpen} />
          <ProposalModal isOpen={isOpen} onClose={onClose} />
        </Box>
      </Flex>
      <Accordion w="100%">
        {items.map((item: string) => {
          return (
            <ListItem key={`active-${item}`} itemName={item} isActiveList />
          );
        })}
      </Accordion>
      <Box mt="8">
        <Heading size="md">Deprecated Parameters</Heading>
        <Text fontSize="sm" opacity="0.72" mt="1">
          These parameters are inactive and available for reference only.
        </Text>
      </Box>
      <Accordion w="100%">
        {items.map((item: string) => {
          return (
            <ListItem
              key={`inactive-${item}`}
              itemName={item}
              isActiveList={false}
            />
          );
        })}
      </Accordion>
    </>
  );
}
