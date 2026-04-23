import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORY_TITLES, categoryIndexForQuestionIndex } from '../data/categories';
import { LIKERT_OPTIONS, type LikertValue } from '../data/likert';
import { QUESTIONS } from '../data/questions';
import { useAssessment } from '../context/AssessmentContext';
import type { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Question'>;
};

export function QuestionScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { answers, currentIndex, setCurrentIndex, setAnswer, totalQuestions } = useAssessment();

  const qNum = currentIndex + 1;
  const categoryIndex = categoryIndexForQuestionIndex(currentIndex);
  const categoryTitle = CATEGORY_TITLES[categoryIndex] ?? '';
  const text = QUESTIONS[currentIndex];
  const selected = answers[currentIndex];

  const goPrev = () => {
    if (currentIndex <= 0) {
      navigation.replace('Welcome');
      return;
    }
    setCurrentIndex(currentIndex - 1);
  };

  const goNext = () => {
    if (selected == null) return;
    if (currentIndex >= totalQuestions - 1) {
      navigation.navigate('Results');
      return;
    }
    setCurrentIndex(currentIndex + 1);
  };

  const onPick = (value: LikertValue) => {
    setAnswer(currentIndex, value);
  };

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom + 16 }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 12 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.progress}>
          Question {qNum} of {totalQuestions}
        </Text>
        <Text style={styles.category}>{categoryTitle}</Text>
        <Text style={styles.question}>{text}</Text>
        <View style={styles.options}>
          {LIKERT_OPTIONS.map((o) => {
            const active = selected === o.value;
            return (
              <TouchableOpacity
                key={o.value}
                style={[styles.option, active && styles.optionActive]}
                onPress={() => onPick(o.value)}
                activeOpacity={0.8}
              >
                <Text style={[styles.optionNum, active && styles.optionNumActive]}>{o.value}</Text>
                <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{o.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={goPrev} activeOpacity={0.8}>
          <Text style={styles.secondaryBtnText}>{currentIndex === 0 ? 'Exit' : 'Back'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryBtn, selected == null && styles.primaryBtnDisabled]}
          onPress={goNext}
          disabled={selected == null}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>
            {currentIndex >= totalQuestions - 1 ? 'See results' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  progress: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 4,
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0d9488',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 16,
  },
  question: {
    fontSize: 22,
    lineHeight: 32,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 24,
  },
  options: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  optionActive: {
    borderColor: '#0d9488',
    backgroundColor: '#ecfdf5',
  },
  optionNum: {
    width: 28,
    fontSize: 16,
    fontWeight: '700',
    color: '#64748b',
  },
  optionNumActive: {
    color: '#0f766e',
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    color: '#334155',
  },
  optionLabelActive: {
    color: '#0f172a',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e2e8f0',
    backgroundColor: '#fff',
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#0d9488',
  },
  primaryBtnDisabled: {
    backgroundColor: '#94a3b8',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
