import * as React from 'react';
import { Modal as RNModal, useWindowDimensions } from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  runOnUI,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Image, Pressable, Text, View } from '@/components/ui';

type BannerImageViewerProps = {
  visible: boolean;
  imageUri: string | null;
  onClose: () => void;
};

const MAX_SCALE = 4;

export function BannerImageViewer({ visible, imageUri, onClose }: BannerImageViewerProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const resetTransform = () => {
    'worklet';
    scale.value = withTiming(1);
    savedScale.value = 1;
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
  };

  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.min(savedScale.value * e.scale, MAX_SCALE);
    })
    .onEnd(() => {
      if (scale.value <= 1) {
        resetTransform();
      }
      else {
        savedScale.value = scale.value;
      }
    });

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = savedTranslateX.value + e.translationX;
      translateY.value = savedTranslateY.value + e.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      resetTransform();
    });

  const gesture = Gesture.Exclusive(
    doubleTap,
    Gesture.Simultaneous(pinch, pan),
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const handleClose = () => {
    runOnUI(resetTransform)();
    onClose();
  };

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View className="flex-1 bg-black/90">
          <GestureDetector gesture={gesture}>
            <Animated.View className="flex-1 items-center justify-center">
              {imageUri
                ? (
                    <Animated.View style={animatedStyle}>
                      <Image
                        source={{ uri: imageUri }}
                        style={{ width, height }}
                        contentFit="contain"
                      />
                    </Animated.View>
                  )
                : null}
            </Animated.View>
          </GestureDetector>

          {/* Nút đóng */}
          <Pressable
            accessibilityRole="button"
            onPress={handleClose}
            hitSlop={8}
            className="absolute left-4 rounded-full bg-black/60 px-4 py-2"
            style={{ top: insets.top + 8 }}
          >
            <Text className="text-base font-medium text-white">Đóng</Text>
          </Pressable>
        </View>
      </GestureHandlerRootView>
    </RNModal>
  );
}
