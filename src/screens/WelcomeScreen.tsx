import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LIKERT_OPTIONS } from '../data/likert';
import { useAssessment } from '../context/AssessmentContext';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export function WelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { reset } = useAssessment();

  return (
    <ScrollView
      contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}
    >
      <Text style={styles.title}>Mental skills inventory</Text>
      <Text style={styles.subtitle}>
        From Joe Friel’s <Text style={styles.italic}>The Triathlete’s Training Bible</Text>
      </Text>
      <Text style={styles.body}>
        Read each statement and choose how often it applies to you, from 1 (never) through 6 (always).
      </Text>
      <View style={styles.scaleBox}>
        <Text style={styles.scaleTitle}>Response scale</Text>
        {LIKERT_OPTIONS.map((o) => (
          <Text key={o.value} style={styles.scaleRow}>
            <Text style={styles.scaleNum}>{o.value}</Text>
            {' — '}
            {o.label.toUpperCase()}
          </Text>
        ))}
      </View>
      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={() => {
          reset();
          navigation.replace('Question');
        }}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryBtnText}>Begin assessment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 24,
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 20,
  },
  italic: {
    fontStyle: 'italic',
  },
  body: {
    fontSize: 17,
    lineHeight: 26,
    color: '#334155',
    marginBottom: 24,
  },
  scaleBox: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 28,
  },
  scaleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  scaleRow: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
  },
  scaleNum: {
    fontWeight: '700',
    color: '#0f172a',
  },
  primaryBtn: {
    backgroundColor: '#0d9488',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
