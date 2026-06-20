import * as React from 'react';
import { useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Image, View } from '@/components/ui';
import botIcon from '../../../../assets/BOT_Final.png';

const SIZE = 56;
const MARGIN = 16;
// Keep the button clear of the bottom tab bar in its initial resting spot.
const TAB_BAR_OFFSET = 80;

export type TrashZone = { x: number; y: number; radius: number };

type FloatingAiButtonProps = {
  onPress: () => void;
  trash: TrashZone;
  onDragStart: () => void;
  onDragEnd: () => void;
  onHoverTrash: (isOver: boolean) => void;
  onDropInTrash: () => void;
};

export function FloatingAiButton({
  onPress,
  trash,
  onDragStart,
  onDragEnd,
  onHoverTrash,
  onDropInTrash,
}: FloatingAiButtonProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const minX = MARGIN;
  const maxX = width - SIZE - MARGIN;
  const minY = insets.top + MARGIN;
  const maxY = height - SIZE - insets.bottom - TAB_BAR_OFFSET;

  const translateX = useSharedValue(maxX);
  const translateY = useSharedValue(maxY);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const overTrash = useSharedValue(0);

  const { x: trashX, y: trashY, radius: trashR } = trash;

  const clamp = (value: number, min: number, max: number) => {
    'worklet';
    return Math.min(Math.max(value, min), max);
  };

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      runOnJS(onDragStart)();
    })
    .onUpdate((event) => {
      translateX.value = clamp(startX.value + event.translationX, minX, maxX);
      translateY.value = clamp(startY.value + event.translationY, minY, maxY);

      const cx = translateX.value + SIZE / 2;
      const cy = translateY.value + SIZE / 2;
      const dx = cx - trashX;
      const dy = cy - trashY;
      const isOver = dx * dx + dy * dy < trashR * trashR ? 1 : 0;
      if (isOver !== overTrash.value) {
        overTrash.value = isOver;
        runOnJS(onHoverTrash)(isOver === 1);
      }
    })
    .onEnd(() => {
      if (overTrash.value === 1) {
        overTrash.value = 0;
        runOnJS(onDropInTrash)();
        runOnJS(onDragEnd)();
        return;
      }
      // Snap to the nearest horizontal edge.
      const snapToRight = translateX.value + SIZE / 2 > width / 2;
      translateX.value = withSpring(snapToRight ? maxX : minX, {
        damping: 18,
        stiffness: 160,
      });
      runOnJS(onDragEnd)();
    });

  const tapGesture = Gesture.Tap()
    .maxDistance(10)
    .onEnd(() => {
      runOnJS(onPress)();
    });

  const gesture = Gesture.Race(panGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            opacity: 0.45,
          },
          animatedStyle,
        ]}
      >
        <View className="size-12 items-center justify-center rounded-full">
          <Image
            className="size-20"
            contentFit="contain"
            source={botIcon}
            testID="ai-button"
          />
        </View>
      </Animated.View>
    </GestureDetector>
  );
}
