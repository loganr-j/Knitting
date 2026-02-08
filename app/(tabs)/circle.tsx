import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { ScreenContent } from '@/components/ScreenContent';

export default function Circle() {
  return (
    <View className={styles.container}>
      <Stack.Screen options={{ title: 'Circle' }} />
      <Container>
        <ScreenContent path="app/(tabs)/circle.tsx" title="Circle" />
        <Link href={{ pathname: '/details', params: { name: 'Dan' } }} asChild>
          <Button title="Show Details" />
        </Link>
      </Container>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white',
};
