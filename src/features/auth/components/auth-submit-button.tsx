import { Pressable, Text } from '@/components/ui';

type Props = {
  label: string;
  onPress: () => void;
  testID: string;
  topMarginClassName: string;
  loading?: boolean;
  disabled?: boolean;
};

export function AuthSubmitButton({
  label,
  onPress,
  testID,
  topMarginClassName,
  loading = false,
  disabled = false,
}: Props) {
  const isInactive = loading || disabled;

  return (
    <Pressable
      accessibilityState={{ disabled: isInactive, busy: loading }}
      className={`${topMarginClassName} h-11 w-40 items-center justify-center self-center rounded-full ${
        isInactive ? 'bg-neutral-400' : 'bg-[#5962ff]'
      }`}
      disabled={isInactive}
      onPress={isInactive ? undefined : onPress}
      style={{
        elevation: isInactive ? 0 : 8,
        shadowColor: '#5962ff',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: isInactive ? 0 : 0.26,
        shadowRadius: 10,
      }}
      testID={testID}
    >
      <Text className="text-base font-bold text-white dark:text-white">
        {loading ? '…' : label}
      </Text>
    </Pressable>
  );
}
