import { Stack } from 'expo-router';
import { View } from 'react-native';

import { Container } from '@/components/Container';
import { ScreenContent } from '@/components/ScreenContent';

export default function Projects() {
  return (
    <View className={styles.container}>
      <Stack.Screen options={{ title: 'Projects' }} />
      <Container>
        <ScreenContent path="app/(tabs)/projects.tsx" title="Projects" />
      </Container>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white',
};
