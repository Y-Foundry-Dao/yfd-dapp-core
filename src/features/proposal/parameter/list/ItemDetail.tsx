import { Stack, Text } from '@chakra-ui/react';
import buttonStyle from '@scss/chakra.module.scss';

function ItemDetail({ isActive }: { isActive: boolean }) {
  if (!isActive) {
    return <Text opacity="0.72">Deprecated parameter</Text>;
  }

  return (
    <Stack>
      <button className={buttonStyle.standard}>Change</button>
      <button className={buttonStyle['standard-disable']}>Deprecate</button>
    </Stack>
  );
}

export default ItemDetail;
