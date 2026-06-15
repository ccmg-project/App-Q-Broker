import type { AiChatSheetHandle } from '@/features/ai-assistant/components/ai-chat-sheet';
import * as React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AiChatSheet } from '@/features/ai-assistant/components/ai-chat-sheet';
import { FloatingAiButton } from '@/features/ai-assistant/components/floating-ai-button';
import { RestoreTab } from '@/features/ai-assistant/components/restore-tab';
import { TrashDropZone } from '@/features/ai-assistant/components/trash-drop-zone';

const TRASH_BOTTOM_OFFSET = 96;
const TRASH_HIT_RADIUS = 70;

export function AiAssistant() {
  const sheetRef = React.useRef<AiChatSheetHandle>(null);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [hidden, setHidden] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [overTrash, setOverTrash] = React.useState(false);

  const trash = React.useMemo(
    () => ({
      x: width / 2,
      y: height - insets.bottom - TRASH_BOTTOM_OFFSET,
      radius: TRASH_HIT_RADIUS,
    }),
    [width, height, insets.bottom],
  );

  const openChat = React.useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleDragEnd = React.useCallback(() => {
    setDragging(false);
    setOverTrash(false);
  }, []);

  return (
    <>
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        {hidden
          ? (
              <RestoreTab onPress={openChat} />
            )
          : (
              <>
                {dragging && (
                  <TrashDropZone x={trash.x} y={trash.y} active={overTrash} />
                )}
                <FloatingAiButton
                  onPress={openChat}
                  trash={trash}
                  onDragStart={() => setDragging(true)}
                  onDragEnd={handleDragEnd}
                  onHoverTrash={setOverTrash}
                  onDropInTrash={() => setHidden(true)}
                />
              </>
            )}
      </View>
      <AiChatSheet ref={sheetRef} onClose={() => setHidden(false)} />
    </>
  );
}
