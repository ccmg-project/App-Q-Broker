// Audio orchestrator cho 1 câu hỏi luyện tập:
// - Tại mỗi thời điểm chỉ phát 1 audio (câu hỏi hoặc 1 đáp án).
// - Phát/dừng hoàn toàn theo toggle của người dùng; không tự autoplay.
// - Lệnh `play()` chỉ chạy trong effect sau khi player mới đã sẵn sàng,
//   tránh gọi trên instance đã release.
// - Khi slots đổi (sang câu khác), key cũ không còn resolve được URL → tự
//   coi như đã dừng. `useAudioPlayer` sẽ release player cũ theo URL.

import { useCallback, useEffect, useRef, useState } from 'react';

import { useQuestionAudio } from './use-question-audio';

export type QuestionAudioSlots = {
  /** URL audio nội dung câu hỏi. */
  questionUrl?: string;
  /** Map key đáp án → URL audio. */
  optionUrls: Record<string, string>;
};

export type UseQuestionAudioBoardOptions = {
  slots: QuestionAudioSlots;
};

export type UseQuestionAudioBoardResult = {
  /** Key đang phát (`'question'` hoặc key đáp án), null nếu không phát. */
  playingKey: string | null;
  /** Bấm Speaker để phát; bấm lại để dừng. */
  togglePlay: (key: string) => void;
  /** Dừng playback hiện tại (nếu có). */
  stop: () => void;
};

export const QUESTION_AUDIO_KEY = 'question';

function resolveUrlForKey(slots: QuestionAudioSlots, key: string): string | undefined {
  if (key === QUESTION_AUDIO_KEY)
    return slots.questionUrl;
  return slots.optionUrls[key];
}

export function useQuestionAudioBoard(
  options: UseQuestionAudioBoardOptions,
): UseQuestionAudioBoardResult {
  const { slots } = options;
  const [requestedKey, setRequestedKey] = useState<string | null>(null);
  const pendingPlayRef = useRef(false);

  const resolvedUrl = requestedKey ? resolveUrlForKey(slots, requestedKey) : undefined;
  const playingKey = resolvedUrl ? requestedKey : null;

  const audioPlayer = useQuestionAudio({
    url: resolvedUrl,
  });
  const playCurrent = audioPlayer.play;
  const stopCurrent = audioPlayer.stop;

  useEffect(() => {
    if (!pendingPlayRef.current)
      return;
    pendingPlayRef.current = false;
    if (resolvedUrl)
      playCurrent();
  }, [playCurrent, resolvedUrl]);

  const stop = useCallback(() => {
    stopCurrent();
    setRequestedKey(null);
  }, [stopCurrent]);

  const togglePlay = useCallback((key: string) => {
    if (!resolveUrlForKey(slots, key))
      return;

    if (playingKey === key) {
      stopCurrent();
      setRequestedKey(null);
      return;
    }

    stopCurrent();
    pendingPlayRef.current = true;
    setRequestedKey(key);
  }, [playingKey, slots, stopCurrent]);

  return { playingKey, togglePlay, stop };
}
