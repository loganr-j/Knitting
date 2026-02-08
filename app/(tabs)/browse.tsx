import { Stack } from 'expo-router';
import { View } from 'react-native';

import { Container } from '@/components/Container';
import { ScreenContent } from '@/components/ScreenContent';

export default function Browse() {
  return (
    <View className={styles.container}>
      <Stack.Screen options={{ title: 'Browse' }} />
      <Container>
        <ScreenContent path="app/(tabs)/browse.tsx" title="Browse" />
      </Container>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white',
};
