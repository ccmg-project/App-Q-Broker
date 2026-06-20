import type { BottomSheetModalProps, BottomSheetModal as BottomSheetModalRef } from '@gorhom/bottom-sheet';
import type { Ref } from 'react';

import type { ChatMessage } from '@/features/ai-assistant/types';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import * as React from 'react';
import { useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUniwind, withUniwind } from 'uniwind';

import {
  colors,
  Image,
  Pressable,
  renderBackdrop,
  Text,
  View,
} from '@/components/ui';
import { ChatMessageBubble } from '@/features/ai-assistant/components/chat-message-bubble';
import botIcon from '../../../../assets/BOT_Final.png';

const MessagesScrollView = withUniwind(BottomSheetScrollView);
const ChatInput = withUniwind(BottomSheetTextInput);

type ChatMode = 'expanded' | 'minimized';

export type AiChatSheetHandle = {
  present: () => void;
  dismiss: () => void;
};

// Placeholder reply until the real AI is integrated.
const PLACEHOLDER_REPLY
  = 'Cảm ơn câu hỏi của bạn! Tính năng trả lời bằng AI đang được phát triển và sẽ sớm ra mắt. 🚀';

const WELCOME_BULLETS = [
  'Trả lời, giải thích câu hỏi trắc nghiệm từ bộ đề thi sát hạch.',
  'Tra cứu và giải thích các quy định pháp luật liên quan đến bất động sản.',
  'Giải thích thuật ngữ chuyên ngành bất động sản một cách dễ hiểu.',
];

function getModeProps(
  mode: ChatMode,
  screenHeight: number,
): Partial<BottomSheetModalProps> {
  if (mode === 'minimized') {
    return {
      detached: true,
      bottomInset: Math.round(screenHeight * 0.18),
      snapPoints: ['56%'],
      style: { marginHorizontal: 12, overflow: 'hidden', borderRadius: 20 },
    };
  }
  return {
    detached: false,
    snapPoints: ['92%'],
  };
}

function useChatController(ref?: Ref<AiChatSheetHandle>, onClose?: () => void) {
  const { height: screenHeight } = useWindowDimensions();
  const innerRef = React.useRef<BottomSheetModalRef>(null);
  const isOpenRef = React.useRef(false);
  // Ignore the dismiss event fired while remounting on a size toggle.
  const ignoreDismissRef = React.useRef(false);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  const [mode, setMode] = React.useState<ChatMode>('expanded');
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [draft, setDraft] = React.useState('');
  const scrollRef = React.useRef<React.ComponentRef<typeof BottomSheetScrollView>>(null);

  React.useImperativeHandle(
    ref,
    () => ({
      present: () => {
        isOpenRef.current = true;
        // Always (re)open in the expanded state, in a fixed position.
        setMode('expanded');
        requestAnimationFrame(() => innerRef.current?.present());
      },
      dismiss: () => {
        isOpenRef.current = false;
        innerRef.current?.dismiss();
      },
    }),
    [],
  );

  const closeSheet = React.useCallback(() => {
    isOpenRef.current = false;
    innerRef.current?.dismiss();
  }, []);

  const toggleSize = React.useCallback(() => {
    ignoreDismissRef.current = true;
    setMode(prev => (prev === 'expanded' ? 'minimized' : 'expanded'));
  }, []);

  // After a mode change the sheet remounts (key={mode}); re-present it so it
  // settles at the new fixed size/position without the user losing the sheet.
  React.useEffect(() => {
    if (isOpenRef.current) {
      const id = requestAnimationFrame(() => innerRef.current?.present());
      return () => cancelAnimationFrame(id);
    }
  }, [mode]);

  const handleDismiss = React.useCallback(() => {
    if (ignoreDismissRef.current) {
      ignoreDismissRef.current = false;
      return;
    }
    isOpenRef.current = false;
    onCloseRef.current?.();
  }, []);

  const scrollToEnd = React.useCallback(() => {
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
  }, []);

  const handleSend = React.useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }

    const userMessage: ChatMessage = { id: `${Date.now()}`, role: 'user', text };
    const reply: ChatMessage = {
      id: `${Date.now()}-reply`,
      role: 'assistant',
      text: PLACEHOLDER_REPLY,
    };

    setMessages(prev => [...prev, userMessage, reply]);
    setDraft('');
    scrollToEnd();
  }, [draft, scrollToEnd]);

  const modeProps = React.useMemo(
    () => getModeProps(mode, screenHeight),
    [mode, screenHeight],
  );

  return {
    innerRef,
    scrollRef,
    mode,
    modeProps,
    messages,
    draft,
    setDraft,
    closeSheet,
    toggleSize,
    handleDismiss,
    handleSend,
    scrollToEnd,
    isExpanded: mode === 'expanded',
    canSend: draft.trim().length > 0,
  };
}

export function AiChatSheet({
  ref,
  onClose,
}: {
  ref?: Ref<AiChatSheetHandle>;
  onClose?: () => void;
}) {
  const { theme } = useUniwind();
  const c = useChatController(ref, onClose);
  const isDark = theme === 'dark';

  return (
    <BottomSheetModal
      key={c.mode}
      ref={c.innerRef}
      index={0}
      onDismiss={c.handleDismiss}
      backdropComponent={renderBackdrop}
      handleComponent={null}
      enableDynamicSizing={false}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={{
        backgroundColor: isDark ? colors.darkBackground : colors.white,
        borderRadius: 20,
      }}
      {...c.modeProps}
    >
      <View className="flex-1 overflow-hidden rounded-[20px]">
        <ChatHeader
          onClose={c.closeSheet}
          isExpanded={c.isExpanded}
          onToggleSize={c.toggleSize}
        />

        <MessagesScrollView
          ref={c.scrollRef}
          className="flex-1 bg-[#eff4f8] px-4 dark:bg-[#252728]"
          contentContainerStyle={{ paddingVertical: 16 }}
          onContentSizeChange={c.scrollToEnd}
          showsVerticalScrollIndicator={false}
        >
          <WelcomeCard />
          {c.messages.map(message => (
            <ChatMessageBubble key={message.id} message={message} />
          ))}
        </MessagesScrollView>

        <ChatInputBar
          draft={c.draft}
          onChangeText={c.setDraft}
          onSend={c.handleSend}
          canSend={c.canSend}
        />
      </View>
    </BottomSheetModal>
  );
}

function ChatHeader({
  onClose,
  isExpanded,
  onToggleSize,
}: {
  onClose: () => void;
  isExpanded: boolean;
  onToggleSize: () => void;
}) {
  return (
    <View className="border-b border-neutral-100 bg-white px-4 pt-4 pb-3 dark:border-neutral-800 dark:bg-[#252728]">
      <View className="flex-row items-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Đóng trợ lý AI"
          onPress={onClose}
          className="size-9 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800"
        >
          <XIcon color={colors.neutral[500]} />
        </Pressable>

        <View className="ml-2 size-9 items-center justify-center rounded-full border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
          <Image
            className="size-6"
            contentFit="contain"
            source={botIcon}
            testID="ai-button"
          />
        </View>

        <View className="ml-2.5 flex-1">
          <Text className="text-base font-bold text-neutral-900 dark:text-white">
            Trợ Lý AI Q-Broker
          </Text>
          <View className="mt-0.5 flex-row items-center gap-1.5">
            <View className="size-2 rounded-full bg-success-500" />
            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
              Trợ lý trực tuyến
            </Text>
            <View className="rounded-sm bg-danger-500 px-1.5 py-0.5">
              <Text className="text-[10px] font-bold text-white">Beta</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="mt-2 flex-row justify-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isExpanded ? 'Thu nhỏ' : 'Phóng to'}
          onPress={onToggleSize}
          className="flex-row items-center gap-1.5 px-3 py-1"
          hitSlop={8}
        >
          {isExpanded
            ? <CollapseIcon color={colors.neutral[500]} />
            : <ExpandIcon color={colors.neutral[500]} />}
          <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
            {isExpanded ? 'Thu nhỏ' : 'Phóng to'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function WelcomeCard() {
  return (
    <View className="mb-3 self-start">
      <View className="mb-1.5 flex-row items-center gap-1.5">
        <Image
          className="size-7"
          contentFit="contain"
          source={botIcon}
          testID="register-google-button"
        />
        <Text className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Assistant
        </Text>
      </View>

      <View className="max-w-[92%] rounded-2xl rounded-tl-md bg-white p-4 dark:bg-neutral-800">
        <Text className="text-[15px]/5 text-neutral-800 dark:text-neutral-100">
          Chào bạn! Mình là
          {' '}
          <Text className="font-bold text-neutral-900 dark:text-white">
            Trợ lý Ôn thi Chứng chỉ Hành nghề Môi giới Bất động sản
          </Text>
          , chuyên hỗ trợ các bạn ôn thi sát hạch tại Việt Nam. Mình có thể giúp
          bạn với những nội dung sau:
        </Text>

        <View className="mt-2.5 gap-2">
          {WELCOME_BULLETS.map(bullet => (
            <View key={bullet} className="flex-row gap-2">
              <Text className="text-[15px]/5 text-primary-600">•</Text>
              <Text className="flex-1 text-[15px]/5 text-neutral-700 dark:text-neutral-200">
                {bullet}
              </Text>
            </View>
          ))}
        </View>

        <Text className="mt-2.5 text-[15px]/5 text-neutral-800 dark:text-neutral-100">
          Nếu bạn có câu hỏi cụ thể nào, hãy cho mình biết nhé!
        </Text>
      </View>
    </View>
  );
}

function ChatInputBar({
  draft,
  onChangeText,
  onSend,
  canSend,
}: {
  draft: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  canSend: boolean;
}) {
  return (
    <View className="border-t border-neutral-100 bg-white px-4 pt-3 pb-5 dark:border-neutral-800 dark:bg-[#252728]">
      <View className="flex-row items-end gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-1.5 dark:border-neutral-700 dark:bg-neutral-800">
        <ChatInput
          className="max-h-28 flex-1 py-2 text-[15px] text-neutral-900 dark:text-white"
          placeholder="Nhập câu hỏi của bạn..."
          placeholderTextColor={colors.neutral[400]}
          value={draft}
          onChangeText={onChangeText}
          multiline
          onSubmitEditing={onSend}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Gửi tin nhắn"
          disabled={!canSend}
          onPress={onSend}
          className="size-9 items-center justify-center self-end rounded-full"
          hitSlop={6}
        >
          <SendIcon color={canSend ? colors.primary[600] : colors.neutral[400]} />
        </Pressable>
      </View>

      <Text className="mt-2 text-center text-[11px] text-neutral-400 dark:text-neutral-500">
        Trợ lý AI chỉ mang tính chất hỗ trợ tham khảo, không thay thế tư vấn chuyên môn.
      </Text>
    </View>
  );
}

function XIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6 6 18M6 6l12 12"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ExpandIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CollapseIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8 3v3a2 2 0 0 1-2 2H3m13-5v3a2 2 0 0 0 2 2h3M21 16h-3a2 2 0 0 0-2 2v3M3 16h3a2 2 0 0 1 2 2v3"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SendIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
