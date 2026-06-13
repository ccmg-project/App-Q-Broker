import type { ComponentProps, ReactNode } from 'react';
import { TextInput } from 'react-native';

import { Text, View } from '@/components/ui';

type Props = ComponentProps<typeof TextInput> & {
  label: string;
  rightAccessory?: ReactNode;
};

const webOutlineStyle = {
  outlineStyle: 'none',
} as unknown as ComponentProps<typeof TextInput>['style'];

export function FloatingInput({
  label,
  rightAccessory,
  style,
  ...props
}: Props) {
  return (
    <View className="relative pt-2">
      <View className="absolute top-0 left-4 z-10 bg-white px-2">
        <Text className="text-[13px] font-semibold text-neutral-700 dark:text-neutral-700">
          {label}
        </Text>
      </View>
      <View className="h-12 flex-row items-center rounded-lg border border-neutral-300 bg-white px-4">
        <TextInput
          placeholderTextColor="#9ca3af"
          style={[
            {
              color: '#111827',
              flex: 1,
              fontSize: 15,
              padding: 0,
            },
            webOutlineStyle,
            style,
          ]}
          {...props}
        />
        {rightAccessory}
      </View>
    </View>
  );
}
