import { useState } from 'react';
import { StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  const handleLongPress = () => {
    Alert.alert('長押し', '長押しが検出されました！');
    setIsOn(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={true}>
        <ThemedView style={styles.content}>
          <ThemedText type="title" style={styles.title}>
            学習用アプリ
          </ThemedText>
          
          <ThemedText style={styles.description}>
            このアプリは、React NativeとExpoを使った学習用のサンプルアプリです。
            ScrollViewを使った縦スクロール、状態管理、ボタン操作などを学ぶことができます。
          </ThemedText>

          <ThemedView style={styles.statusContainer}>
            <ThemedText type="subtitle" style={styles.statusLabel}>
              現在の状態:
            </ThemedText>
            <ThemedText
              type="defaultSemiBold"
              style={[styles.statusValue, isOn && styles.statusOn]}>
              {isOn ? 'ON' : 'OFF'}
            </ThemedText>
          </ThemedView>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              isOn && styles.buttonOn,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleToggle}
            onLongPress={handleLongPress}>
            <ThemedText style={styles.buttonText}>
              {isOn ? 'OFFに切り替え' : 'ONに切り替え'}
            </ThemedText>
          </Pressable>

          <ThemedText style={styles.hint}>
            ヒント: ボタンを長押しすると、状態がリセットされます。
          </ThemedText>

          <ThemedView style={styles.infoContainer}>
            <ThemedText type="subtitle" style={styles.infoTitle}>
              このアプリについて
            </ThemedText>
            <ThemedText style={styles.infoText}>
              • ScrollViewを使用した縦スクロール{'\n'}
              • useStateによる状態管理{'\n'}
              • Pressableコンポーネントの使用{'\n'}
              • onLongPressによる長押し操作{'\n'}
              • Safe Areaを考慮したレイアウト
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  content: {
    gap: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 8,
  },
  statusContainer: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    gap: 8,
  },
  statusLabel: {
    fontSize: 18,
  },
  statusValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#666',
  },
  statusOn: {
    color: '#0a7ea4',
  },
  button: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  buttonOn: {
    backgroundColor: '#ff6b6b',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.7,
  },
  infoContainer: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(128, 128, 128, 0.05)',
    gap: 12,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 15,
    lineHeight: 24,
  },
});

