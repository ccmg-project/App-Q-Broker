/**
 * HistoryQuestionSlide - hiển thị câu hỏi + đáp án + nút mở giải thích cho màn History Detail.
 *
 * Mirror UX từ `QuizQuestionSlide` mini-app nhưng dành riêng cho màn lịch sử:
 * - Read-only: không cho chọn đáp án, hiển thị đúng/sai theo `chosenOption` & `isCorrect`.
 * - Đáp án đúng (không được user chọn): border nét đứt xanh lá.
 * - Đáp án đúng được user chọn: border đặc xanh lá, text xanh.
 * - Đáp án sai user chọn: border đặc đỏ.
 * - Toggle "Giải thích" mở rộng thẻ GIẢI THÍCH CHI TIẾT phía dưới câu hỏi.
 */

import type {
  ExamHistoryDetailOption,
  ExamHistoryDetailQuestion,
} from '@/lib/exams';
import * as React from 'react';

import Svg, { Path } from 'react-native-svg';
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';

import { Speaker } from '@/components/ui/icons';

import { useQuestionAudioBoard } from '@/lib/questions';

type OptionState = 'default' | 'correct-unpicked' | 'correct-picked' | 'wrong';

const EXPLANATION_BG = '#FFF7ED';
const EXPLANATION_BORDER = '#FED7AA';
const EXPLANATION_TITLE = '#9A3412';
const EXPLANATION_TEXT = '#7C2D12';

const HINT_BG = '#E0F2FE';
const HINT_BORDER = '#7DD3FC';
const HINT_TEXT = '#0369A1';

const AUDIO_ACTIVE = '#F59E0B';
const AUDIO_INACTIVE = '#94A3B8';

const LETTER_DEFAULT_BG = '#E2E8F0';
const LETTER_DEFAULT_TEXT = '#475569';

function LightbulbIcon({
  color = '#000',
  width = 16,
  height = 16,
}: {
  color?: string;
  width?: number;
  height?: number;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.5 1 2.3v1h6v-1c0-.8.3-1.7 1-2.3A7 7 0 0 0 12 2Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type HistoryOptionRowProps = {
  label: string;
  text: string;
  state: OptionState;
  hasAudio: boolean;
  isAudioPlaying: boolean;
  onSpeakerPress: () => void;
};

function HistoryOptionRow({
  label,
  text,
  state,
  hasAudio,
  isAudioPlaying,
  onSpeakerPress,
}: HistoryOptionRowProps) {
  const containerClass = (() => {
    switch (state) {
      case 'correct-unpicked':
        return 'border-2 border-dashed border-green-500 bg-green-50';
      case 'correct-picked':
        return 'border-2 border-green-500 bg-green-50';
      case 'wrong':
        return 'border-2 border-red-400 bg-red-50';
      default:
        return 'border border-neutral-200 bg-white';
    }
  })();

  const letterBg = (() => {
    switch (state) {
      case 'correct-unpicked':
      case 'correct-picked':
        return 'bg-green-500';
      case 'wrong':
        return 'bg-red-400';
      default:
        return LETTER_DEFAULT_BG;
    }
  })();

  const isCorrectFamily = state === 'correct-unpicked' || state === 'correct-picked';
  const isWrongFamily = state === 'wrong';

  // Giữ nguyên chữ A/B/C/D - chỉ đổi màu nền/viền/text để biểu thị đúng/sai
  const letterColor = isCorrectFamily
    ? '#FFFFFF'
    : isWrongFamily
      ? '#FFFFFF'
      : LETTER_DEFAULT_TEXT;

  const textColor = isCorrectFamily
    ? '#15803D'
    : isWrongFamily
      ? '#B91C1C'
      : '#202244';

  return (
    <View
      className={`mb-3 flex-row items-center rounded-2xl p-4 ${containerClass}`}
    >
      <View
        className={`mr-4 size-9 items-center justify-center rounded-full ${letterBg}`}
      >
        <Text className="text-sm font-bold" style={{ color: letterColor }}>
          {label}
        </Text>
      </View>
      <Text
        className="flex-1 text-sm/5 font-medium"
        style={{ color: textColor }}
      >
        {text}
      </Text>
      <Pressable
        className="ml-2 p-1"
        hitSlop={8}
        disabled={!hasAudio}
        onPress={hasAudio ? onSpeakerPress : undefined}
      >
        <Speaker
          color={isAudioPlaying ? AUDIO_ACTIVE : (hasAudio ? AUDIO_ACTIVE : AUDIO_INACTIVE)}
          width={18}
          height={18}
        />
      </Pressable>
    </View>
  );
}

function resolveOptionState(
  option: ExamHistoryDetailOption,
  chosenOption: string | null,
  isQuestionCorrect: boolean,
): OptionState {
  const isCorrect = option.isCorrect;
  const isChosen = chosenOption != null && option.key === chosenOption;
  if (isCorrect) {
    return isChosen ? 'correct-picked' : 'correct-unpicked';
  }
  if (isChosen && !isQuestionCorrect) {
    return 'wrong';
  }
  return 'default';
}

type HistoryQuestionSlideProps = {
  question: ExamHistoryDetailQuestion;
  index: number;
};

export function HistoryQuestionSlide({ question, index }: HistoryQuestionSlideProps) {
  const [showExplanation, setShowExplanation] = React.useState(false);

  const audioSlots = React.useMemo(() => {
    const optionUrls: Record<string, string> = {};
    for (const opt of question.options) {
      const url = opt.audioPresignedUrl;
      if (url)
        optionUrls[opt.key] = url;
    }
    return {
      questionUrl: question.audioPresignedUrl,
      optionUrls,
    };
  }, [question.options, question.audioPresignedUrl]);

  const { playingKey, togglePlay } = useQuestionAudioBoard({ slots: audioSlots });

  const displayOrder = question.displayOrder && question.displayOrder.length > 0
    ? question.displayOrder
    : question.options.map(o => o.key);

  const labels = ['A', 'B', 'C', 'D'];
  const hasExplanation = Boolean(question.explanation && question.explanation.trim().length > 0);

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 16, paddingTop: 8 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header row: Câu hỏi + Gợp ý */}
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-base font-bold text-[#202244]">
          {`Câu hỏi ${index + 1}`}
        </Text>
        <View
          className="flex-row items-center gap-1.5 rounded-full px-3 py-1"
          style={{ backgroundColor: HINT_BG, borderColor: HINT_BORDER, borderWidth: 1 }}
        >
          <Text
            className="text-[10px] font-bold tracking-widest uppercase"
            style={{ color: HINT_TEXT }}
          >
            Gợi ý
          </Text>
        </View>
      </View>

      {/* Question card */}
      <View className="mb-3 flex-row items-start rounded-2xl bg-white p-4 shadow-sm">
        <Text className="flex-1 pr-2 text-base/6 font-medium text-[#202244]">
          {question.content}
        </Text>
        {audioSlots.questionUrl && (
          <Pressable
            hitSlop={8}
            onPress={() => togglePlay('question')}
            className="mt-1 ml-2 p-1"
          >
            <Speaker color={AUDIO_ACTIVE} width={20} height={20} />
          </Pressable>
        )}
      </View>

      {/* Giải thích toggle */}
      {hasExplanation && (
        <>
          <Pressable
            onPress={() => setShowExplanation(prev => !prev)}
            hitSlop={6}
            className="mb-3 flex-row items-center justify-between rounded-full px-4 py-2.5"
            style={{
              backgroundColor: showExplanation ? '#FB923C' : '#FFEDD5',
            }}
          >
            <View className="flex-row items-center gap-2">
              <LightbulbIcon
                color={showExplanation ? '#FFFFFF' : '#EA580C'}
                width={16}
                height={16}
              />
              <Text
                className="text-sm font-semibold"
                style={{ color: showExplanation ? '#FFFFFF' : '#9A3412' }}
              >
                Giải thích
              </Text>
            </View>
            <Text
              className="text-base font-bold"
              style={{ color: showExplanation ? '#FFFFFF' : '#9A3412' }}
            >
              {showExplanation ? '−' : '+'}
            </Text>
          </Pressable>

          {showExplanation && (
            <View
              className="mb-4 rounded-2xl p-4"
              style={{
                backgroundColor: EXPLANATION_BG,
                borderColor: EXPLANATION_BORDER,
                borderWidth: 1,
              }}
            >
              <Text
                className="mb-2 text-[11px] font-bold tracking-widest uppercase"
                style={{ color: EXPLANATION_TITLE }}
              >
                Giải thích chi tiết
              </Text>
              <Text className="text-sm/6" style={{ color: EXPLANATION_TEXT }}>
                {question.explanation}
              </Text>
            </View>
          )}
        </>
      )}

      {/* Answer options */}
      <View>
        {displayOrder.map((key, idx) => {
          const option = question.options.find(o => o.key === key);
          if (!option)
            return null;
          const label = labels[idx] ?? labels.at(-1);
          const state = resolveOptionState(option, question.chosenOption, question.isCorrect);
          const optionAudioUrl = audioSlots.optionUrls[key];
          return (
            <HistoryOptionRow
              key={key}
              label={label}
              text={option.text}
              state={state}
              hasAudio={Boolean(optionAudioUrl)}
              isAudioPlaying={playingKey === key}
              onSpeakerPress={() => togglePlay(key)}
            />
          );
        })}
      </View>
    </ScrollView>
  );
}
