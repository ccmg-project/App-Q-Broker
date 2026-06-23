import { router } from 'expo-router';
import * as React from 'react';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  useColorScheme,
} from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { ArrowRight, CaretDown } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

export function SurveyScreen() {
  const isDark = useColorScheme() === 'dark';
  const [rating, setRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-slate-50 dark:bg-neutral-950"
    >
      <FocusAwareStatusBar />
      <View className="flex-row items-center justify-between border-b border-neutral-100 bg-white px-4 pt-12 pb-3 dark:border-neutral-800 dark:bg-neutral-900">
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <View className="rotate-180">
            <ArrowRight
              width={22}
              height={22}
              color={isDark ? '#FFFFFF' : '#000000'}
            />
          </View>
        </Pressable>
        <Text className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {translate('settings.customer.survey') || 'Đóng góp ý kiến'}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="mb-6 px-4 text-center text-[14px] text-slate-500 dark:text-neutral-400">
          Ý kiến của bạn giúp chúng tôi cải thiện ứng dụng tốt hơn.
        </Text>

        <View className="mb-4 rounded-2xl border border-neutral-200/60 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <Text className="mb-2 text-xs font-bold text-slate-400 uppercase dark:text-neutral-500">
            Hạng mục
          </Text>
          <Pressable className="flex-row items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
            <Text className="text-base font-medium text-slate-800 dark:text-neutral-200">
              Khác
            </Text>
            <CaretDown
              width={20}
              height={20}
              color={isDark ? '#A3A3A3' : '#64748B'}
            />
          </Pressable>
        </View>

        <StarRating
          rating={rating}
          onSelectRating={setRating}
          isDark={isDark}
        />

        <View className="mb-6 rounded-2xl border border-neutral-200/60 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <Text className="mb-2 text-xs font-bold text-slate-400 uppercase dark:text-neutral-500">
            Nội dung góp ý
          </Text>
          <View className="h-40 rounded-xl bg-slate-50/60 p-3 dark:bg-neutral-950">
            <TextInput
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholder="Nhập nội dung bạn muốn đóng góp tại đây..."
              placeholderTextColor={isDark ? '#525252' : '#94A3B8'}
              value={feedback}
              onChangeText={setFeedback}
              style={{
                fontSize: 15,
                color: isDark ? '#E5E5E5' : '#334155',
                flex: 1,
              }}
            />
          </View>
        </View>

        <Pressable
          className="w-full items-center justify-center rounded-2xl bg-[#32628F] py-4 shadow-sm active:bg-[#274F75]"
          onPress={() => console.log({ rating, feedback })}
        >
          <Text className="text-base font-bold text-white">Gửi ý kiến</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function StarRating({
  rating,
  onSelectRating,
  isDark,
}: {
  rating: number;
  onSelectRating: (val: number) => void;
  isDark: boolean;
}) {
  return (
    <View className="mb-4 rounded-2xl border border-neutral-200/60 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <Text className="mb-3 text-xs font-bold text-slate-400 uppercase dark:text-neutral-500">
        Đánh giá ứng dụng
      </Text>
      <View className="flex-row items-center justify-start gap-4 py-1">
        {[1, 2, 3, 4, 5].map(val => (
          <Pressable
            key={val}
            onPress={() => onSelectRating(val)}
            className="active:scale-90"
          >
            <Text
              className="text-4xl"
              style={{
                color:
                  val <= rating ? '#EAB308' : isDark ? '#404040' : '#CBD5E1',
              }}
            >
              {val <= rating ? '★' : '☆'}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
