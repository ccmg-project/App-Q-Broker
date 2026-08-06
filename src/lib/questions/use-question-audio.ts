// Audio playback hook cho feature questions.
// - `useAudioPlayer` tự quản lý vòng đời player theo URL.
// - Caller kiểm soát mute/open voice; hook này không phát tự động.

import { useAudioPlayer } from 'expo-audio';
import { useCallback } from 'react';

export type UseQuestionAudioOptions = {
  /**
   * URL presigned trên S3 do backend trả về (vd. `audioPresignedUrl`).
   * Hook không tự fetch - FE phải truyền URL đã sẵn sàng.
   */
  url?: string;
};

export type UseQuestionAudioResult = {
  /** Có URL hợp lệ và sẵn sàng phát. */
  canPlay: boolean;
  /** Phát source hiện tại nếu chưa phát. */
  play: () => void;
  /** Bấm để phát; bấm lại lần nữa để dừng. */
  togglePlay: () => void;
  /** Dừng playback ngay lập tức. */
  stop: () => void;
};

export function useQuestionAudio(options: UseQuestionAudioOptions): UseQuestionAudioResult {
  const { url } = options;
  const player = useAudioPlayer(url ?? null);

  const play = useCallback(() => {
    if (!url)
      return;

    try {
      player.play();
    }
    catch {
      // Player có thể đang được release khi màn hình đóng.
    }
  }, [player, url]);

  const stop = useCallback(() => {
    try {
      player.pause();
    }
    catch {
      // Player có thể đang được release khi màn hình đóng.
    }
  }, [player]);

  const togglePlay = useCallback(() => {
    if (!url)
      return;

    try {
      if (player.playing)
        player.pause();
      else
        player.play();
    }
    catch {
      // Player có thể đang được release khi màn hình đóng.
    }
  }, [player, url]);

  return {
    canPlay: Boolean(url),
    play,
    togglePlay,
    stop,
  };
}
