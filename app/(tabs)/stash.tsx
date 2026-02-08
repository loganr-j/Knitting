import { Stack } from 'expo-router';
import { View } from 'react-native';

import { Container } from '@/components/Container';
import { ScreenContent } from '@/components/ScreenContent';

export default function Stash() {
  return (
    <View className={styles.container}>
      <Stack.Screen options={{ title: 'Stash' }} />
      <Container>
        <ScreenContent path="app/(tabs)/stash.tsx" title="Stash" />
      </Container>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white',
};
