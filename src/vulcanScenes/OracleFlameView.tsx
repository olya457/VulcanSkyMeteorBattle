import React, {useRef, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {vulcanArt} from '../vulcanArt';
import {EmberBackdrop} from '../forgeControls/EmberBackdrop';
import {FlameTabRail} from '../forgeControls/FlameTabRail';
import {CitadelHeader} from '../forgeControls/CitadelHeader';
import {LavaActionButton} from '../forgeControls/LavaActionButton';
import {ObsidianGhostButton} from '../forgeControls/ObsidianGhostButton';
import {colors, platformBottomInset, spacing} from '../magmaStyle/magmaTheme';
import {VulcanTabKey} from '../skyRoutes/routeMarks';
import {EmberState, EmberStateUpdater} from '../emberVault/emberState';

type OracleFlameViewProps = {
  state: EmberState;
  updateState: EmberStateUpdater;
  onOpenTab: (tab: VulcanTabKey) => void;
};

const keyboardRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map(row =>
  row.split(''),
);
const maxQuestionLength = 120;

export function OracleFlameView({state, updateState, onOpenTab}: OracleFlameViewProps) {
  const [question, setQuestion] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [phase, setPhase] = useState<'question' | 'waiting' | 'result'>(
    state.oracleLastResult ? 'result' : 'question',
  );
  const [result, setResult] = useState<'Yes' | 'No' | null>(state.oracleLastResult);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const {width, height} = useWindowDimensions();
  const compact = width < 360 || height < 730;
  const cardImageHeight = Math.min(
    compact ? 218 : 286,
    Math.max(compact ? 174 : 226, height * (compact ? 0.27 : 0.31)),
  );

  const ask = () => {
    if (!question.trim()) {
      return;
    }

    setKeyboardVisible(false);
    setPhase('waiting');

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      const next = Math.random() > 0.5 ? 'Yes' : 'No';
      setResult(next);
      setPhase('result');
      updateState(current => ({
        ...current,
        oracleLastResult: next,
      }));
    }, 1500);
  };

  const reset = () => {
    setQuestion('');
    setKeyboardVisible(false);
    setResult(null);
    setPhase('question');
    updateState(current => ({
      ...current,
      oracleLastResult: null,
    }));
  };

  const appendKey = (value: string) => {
    setQuestion(current => `${current}${value}`.slice(0, maxQuestionLength));
  };

  const removeLastKey = () => {
    setQuestion(current => current.slice(0, -1));
  };

  const share = () => {
    Share.share({
      message: `Coyn Meteor Volcano Clash oracle says: ${result ?? 'Wait'}`,
    });
  };

  return (
    <EmberBackdrop>
      <CitadelHeader title="Yes or no" onLogoPress={() => onOpenTab('about')} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          compact && styles.scrollCompact,
          {
            paddingBottom: platformBottomInset + spacing.navHeight + 18,
          },
        ]}>
        <Image
          source={vulcanArt.onboardingGrow}
          style={[
            styles.oracleImage,
            compact && styles.oracleImageCompact,
            {height: cardImageHeight},
          ]}
          resizeMode="cover"
        />
        <View style={[styles.panel, compact && styles.panelCompact]}>
          {phase === 'question' ? (
            <>
              <Text style={styles.panelTitle}>Ask your question</Text>
              <Pressable
                testID="oracle-question-input"
                onPress={() => setKeyboardVisible(true)}
                style={[
                  styles.input,
                  keyboardVisible && styles.inputActive,
                  compact && styles.inputCompact,
                ]}>
                {question ? (
                  <Text style={styles.inputText} numberOfLines={4}>
                    {question}
                  </Text>
                ) : (
                  <Text style={styles.placeholder}>Question</Text>
                )}
              </Pressable>
              {keyboardVisible ? (
                <View style={[styles.customKeyboard, compact && styles.customKeyboardCompact]}>
                  {keyboardRows.map(row => (
                    <View key={row.join('')} style={styles.keyboardRow}>
                      {row.map(letter => (
                        <Pressable
                          key={letter}
                          testID={`oracle-key-${letter}`}
                          onPress={() => appendKey(letter)}
                          style={({pressed}) => [
                            styles.keyButton,
                            compact && styles.keyButtonCompact,
                            pressed && styles.keyButtonPressed,
                          ]}>
                          <Text style={[styles.keyText, compact && styles.keyTextCompact]}>
                            {letter}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  ))}
                  <View style={styles.keyboardTools}>
                    <Pressable
                      testID="oracle-key-clear"
                      onPress={() => setQuestion('')}
                      style={({pressed}) => [
                        styles.toolKey,
                        styles.smallToolKey,
                        pressed && styles.keyButtonPressed,
                      ]}>
                      <Text style={styles.toolText}>Clear</Text>
                    </Pressable>
                    <Pressable
                      testID="oracle-key-space"
                      onPress={() => appendKey(' ')}
                      style={({pressed}) => [
                        styles.toolKey,
                        styles.spaceKey,
                        pressed && styles.keyButtonPressed,
                      ]}>
                      <Text style={styles.toolText}>Space</Text>
                    </Pressable>
                    <Pressable
                      testID="oracle-key-delete"
                      onPress={removeLastKey}
                      style={({pressed}) => [
                        styles.toolKey,
                        styles.smallToolKey,
                        pressed && styles.keyButtonPressed,
                      ]}>
                      <Text style={styles.toolText}>Del</Text>
                    </Pressable>
                    <Pressable
                      testID="oracle-key-done"
                      onPress={() => setKeyboardVisible(false)}
                      style={({pressed}) => [
                        styles.toolKey,
                        styles.doneKey,
                        pressed && styles.keyButtonPressed,
                      ]}>
                      <Text style={[styles.toolText, styles.doneText]}>Done</Text>
                    </Pressable>
                  </View>
                </View>
              ) : null}
              <LavaActionButton
                testID="oracle-next"
                label="Next"
                onPress={ask}
                disabled={!question.trim()}
                style={styles.mainButton}
              />
            </>
          ) : null}
          {phase === 'waiting' ? (
            <View style={[styles.waitingBox, compact && styles.waitingBoxCompact]}>
              <Text style={styles.waiting}>Wait a minute...</Text>
            </View>
          ) : null}
          {phase === 'result' ? (
            <>
              <Text style={styles.panelTitle}>Result</Text>
              <Text style={styles.result}>{result}</Text>
              <View style={styles.actions}>
                <ObsidianGhostButton label="Back" icon="‹" onPress={reset} style={styles.actionButton} />
                <LavaActionButton label="Share" onPress={share} style={styles.shareButton} />
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
      <FlameTabRail active="oracle" onChange={onOpenTab} />
    </EmberBackdrop>
  );
}

const styles = StyleSheet.create({
  scroll: {
    alignItems: 'center',
    paddingTop: 4,
  },
  scrollCompact: {
    paddingTop: 0,
  },
  oracleImage: {
    width: '86%',
    maxWidth: 380,
    borderRadius: 14,
    borderWidth: 1.3,
    borderColor: colors.gold,
    backgroundColor: colors.wineSoft,
  },
  oracleImageCompact: {
    width: '88%',
    borderRadius: 12,
  },
  panel: {
    width: '82%',
    maxWidth: 360,
    minHeight: 190,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: colors.gold,
    backgroundColor: 'rgba(72, 0, 8, 0.94)',
    marginTop: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 5},
    elevation: 6,
  },
  panelCompact: {
    width: '86%',
    minHeight: 164,
    borderRadius: 12,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
  },
  panelTitle: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 12,
  },
  input: {
    width: '100%',
    minHeight: 106,
    borderRadius: 14,
    backgroundColor: 'rgba(12, 0, 3, 0.78)',
    paddingHorizontal: 14,
    paddingTop: 13,
    paddingBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(246, 194, 26, 0.22)',
  },
  inputActive: {
    borderColor: colors.goldLight,
  },
  inputCompact: {
    minHeight: 86,
    borderRadius: 12,
  },
  inputText: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 19,
  },
  placeholder: {
    color: 'rgba(255,255,255,0.48)',
    fontSize: 14,
  },
  customKeyboard: {
    width: '100%',
    marginTop: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(246, 194, 26, 0.28)',
    backgroundColor: 'rgba(23, 0, 4, 0.72)',
    paddingHorizontal: 7,
    paddingVertical: 8,
  },
  customKeyboardCompact: {
    marginTop: 10,
    paddingHorizontal: 5,
    paddingVertical: 7,
  },
  keyboardRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 6,
  },
  keyButton: {
    flex: 1,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(246, 194, 26, 0.35)',
    backgroundColor: 'rgba(75, 0, 9, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 1.5,
  },
  keyButtonCompact: {
    height: 27,
    borderRadius: 7,
    marginHorizontal: 1,
  },
  keyButtonPressed: {
    backgroundColor: 'rgba(255, 138, 0, 0.5)',
  },
  keyText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
  },
  keyTextCompact: {
    fontSize: 11,
  },
  keyboardTools: {
    flexDirection: 'row',
    marginTop: 1,
  },
  toolKey: {
    height: 32,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(246, 194, 26, 0.4)',
    backgroundColor: 'rgba(75, 0, 9, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
    paddingHorizontal: 7,
  },
  smallToolKey: {
    flex: 0.9,
  },
  spaceKey: {
    flex: 1.6,
  },
  doneKey: {
    flex: 1,
    backgroundColor: colors.goldLight,
  },
  toolText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '900',
  },
  doneText: {
    color: '#190000',
  },
  mainButton: {
    width: '76%',
    minWidth: 176,
    maxWidth: 240,
    marginTop: 14,
    minHeight: 50,
    borderRadius: 17,
  },
  waitingBox: {
    minHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waitingBoxCompact: {
    minHeight: 118,
  },
  waiting: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  result: {
    color: colors.goldLight,
    fontSize: 46,
    fontWeight: '900',
    textShadowColor: '#190000',
    textShadowOffset: {width: 1, height: 2},
    textShadowRadius: 2,
    marginBottom: 18,
  },
  actions: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: 92,
  },
  shareButton: {
    flex: 1,
    marginLeft: 8,
    minHeight: 48,
  },
});
