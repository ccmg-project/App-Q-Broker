import { View } from '@/components/ui';

export function LockMark() {
  return (
    <View className="items-center justify-center">
      <View className="h-2 w-3 rounded-t-full border border-b-0 border-neutral-500" />
      <View className="h-3 w-4 rounded-sm border border-neutral-500" />
    </View>
  );
}
