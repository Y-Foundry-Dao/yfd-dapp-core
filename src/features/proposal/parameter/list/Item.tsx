import {
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
  Input,
  Box,
  Flex,
  Spacer,
  Text
} from '@chakra-ui/react';
import useGovernanceParameter from 'hooks/useGovernanceParameter';
import ItemDetail from './ItemDetail';
import chakra from '@scss/chakra.module.scss';

type ListItemProps = {
  itemName: string;
  isActiveList?: boolean;
};

type GovernanceParameterValue = {
  min?: string | number;
  value?: string | number;
  max?: string | number;
};

function ListItem({ itemName, isActiveList = true }: ListItemProps) {
  const { governanceParameterDetails } = useGovernanceParameter(itemName);

  if (Object.keys(governanceParameterDetails).length > 0) {
    if (Boolean(governanceParameterDetails.active) !== isActiveList) {
      return null;
    }

    const paramType = Object.keys(governanceParameterDetails.parameter_type)[0];
    let paramTypeName = paramType.replace('_', ' ');
    paramTypeName = paramTypeName.toUpperCase();
    const itemData = Object.values(
      governanceParameterDetails.parameter_type
    )[0] as GovernanceParameterValue;
    return (
      <AccordionItem layerStyle="accordionProposalItem">
        <AccordionButton>
          <Flex w="100%">
            <Box textAlign="left" pt="2" w="75%">
              <Text>{governanceParameterDetails.name}</Text>
            </Box>
            <Spacer />
            <Box w="25%">
              {paramTypeName}
              <br />
              <InputGroup>
                <InputLeftAddon
                  className={chakra.inputAddon}
                  children={itemData.min}
                />
                {governanceParameterDetails.active ? (
                  <Input
                    className={chakra.inputGovActive}
                    w="100px"
                    placeholder={String(itemData.value ?? '')}
                    _placeholder={{
                      opacity: 1,
                      fontWeight: 500,
                      color: '#eee'
                    }}
                  />
                ) : (
                  <Input
                    disabled
                    className={chakra.inputGovDisable}
                    placeholder={String(itemData.value ?? '')}
                  />
                )}
                <InputRightAddon
                  className={chakra.inputAddon}
                  bgColor="gray"
                  children={itemData.max}
                />
              </InputGroup>
            </Box>
            <Spacer />
            <Box alignContent="right">
              <AccordionIcon />
            </Box>
          </Flex>
        </AccordionButton>
        <AccordionPanel layerStyle="accordionProposalPanel" pb="5">
          <Flex>
            <Box w="70%" className={chakra.description}>
              <Text px="2">{governanceParameterDetails.description}</Text>
            </Box>
            <Spacer />
            <Box w="30%">
              <ItemDetail
                isActive={Boolean(governanceParameterDetails.active)}
              />
            </Box>
          </Flex>
        </AccordionPanel>
      </AccordionItem>
    );
  }
  return <Text>Loading...</Text>;
}

export default ListItem;
