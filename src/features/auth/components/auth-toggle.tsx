import { Pressable, Text, View } from '@/components/ui';

type Props = {
  label: string;
  onPress: () => void;
  testID: string;
  value: boolean;
};

export function AuthToggle({ label, onPress, testID, value }: Props) {
  return (
    <Pressable
      className="flex-row items-center"
      onPress={onPress}
      testID={testID}
    >
      <View
        className={`relative mr-2 h-1.5 w-4 rounded-full ${value ? 'bg-[#5962ff]' : 'bg-neutral-500'}`}
      >
        <View
          className="absolute -top-px size-2 rounded-full bg-neutral-700"
          style={{ left: value ? 8 : 0 }}
        />
      </View>
      <Text className="text-xs text-neutral-600 dark:text-neutral-600">
        {label}
      </Text>
    </Pressable>
  );
}
