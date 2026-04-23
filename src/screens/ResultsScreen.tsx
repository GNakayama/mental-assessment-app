import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CATEGORY_TITLES,
  ratingFromSubtotal,
  sumCategory,
} from '../data/categories';
import { useAssessment } from '../context/AssessmentContext';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Results'>;
};

export function ResultsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { answers, reset } = useAssessment();

  const rows = CATEGORY_TITLES.map((title, i) => {
    const total = sumCategory(answers, i);
    const rating = ratingFromSubtotal(total);
    return { title, total, rating };
  });

  const avgRating =
    rows.reduce((s, r) => s + r.rating, 0) / (rows.length || 1);

  return (
    <ScrollView
      contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 28 }]}
    >
      <Text style={styles.title}>Your results</Text>
      <Text style={styles.subtitle}>
        For each area, the total is the sum of six items (1–6 each, range 6–36), then a 1–5
        rating from the book’s scale.
      </Text>
      <View style={styles.table}>
        <View style={[styles.row, styles.headerRow]}>
          <Text style={[styles.cell, styles.headerCell, styles.colArea]}>Area</Text>
          <Text style={[styles.cell, styles.headerCell, styles.colTotal]}>Total</Text>
          <Text style={[styles.cell, styles.headerCell, styles.colRating]}>Rating</Text>
        </View>
        {rows.map((r) => (
          <View key={r.title} style={styles.row}>
            <Text style={[styles.cell, styles.colArea]}>{r.title}</Text>
            <Text style={[styles.cell, styles.colTotal, styles.mono]}>{r.total}</Text>
            <Text style={[styles.cell, styles.colRating, styles.ratingBadge]}>{r.rating}</Text>
          </View>
        ))}
      </View>
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Average rating (across five areas)</Text>
        <Text style={styles.summaryValue}>{avgRating.toFixed(2)}</Text>
      </View>
      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Rating scale</Text>
        <Text style={styles.legendRow}>32–36 → 5</Text>
        <Text style={styles.legendRow}>27–31 → 4</Text>
        <Text style={styles.legendRow}>21–26 → 3</Text>
        <Text style={styles.legendRow}>16–20 → 2</Text>
        <Text style={styles.legendRow}>6–15 → 1</Text>
      </View>
      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={() => {
          reset();
          navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
        }}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryBtnText}>Start over</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 20,
    maxWidth: 600,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748b',
    marginBottom: 24,
  },
  table: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
    backgroundColor: '#fff',
  },
  headerRow: {
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  cell: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    fontSize: 14,
    color: '#334155',
  },
  headerCell: {
    fontWeight: '700',
    color: '#0f172a',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  colArea: {
    flex: 1,
  },
  colTotal: {
    width: 52,
    textAlign: 'center',
  },
  colRating: {
    width: 64,
    textAlign: 'center',
  },
  mono: {
    fontVariant: ['tabular-nums'],
  },
  ratingBadge: {
    fontWeight: '700',
    color: '#0f766e',
    fontSize: 16,
  },
  summary: {
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#0f766e',
    fontWeight: '600',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
  },
  legend: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  legendTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  legendRow: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 2,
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
