import { Pressable, Text } from '@/components/ui';

type Props = {
  label: string;
  onPress: () => void;
  testID: string;
  topMarginClassName: string;
};

export function AuthSubmitButton({
  label,
  onPress,
  testID,
  topMarginClassName,
}: Props) {
  return (
    <Pressable
      className={`${topMarginClassName} h-11 w-40 items-center justify-center self-center rounded-full bg-[#5962ff]`}
      onPress={onPress}
      style={{
        elevation: 8,
        shadowColor: '#5962ff',
        shadowOffset: {
          width: 0,
          height: 8,
        },
        shadowOpacity: 0.26,
        shadowRadius: 10,
      }}
      testID={testID}
    >
      <Text className="text-base font-bold text-white dark:text-white">
        {label}
      </Text>
    </Pressable>
  );
}
