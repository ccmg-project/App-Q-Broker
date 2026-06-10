import { Text, View } from '@/components/ui';

type Props = {
  eyebrow: string;
  title: string;
};

export function AuthHeader({ eyebrow, title }: Props) {
  return (
    <View className="mb-56">
      <Text className="text-xl font-medium text-white">
        {eyebrow}
      </Text>
      <Text className="text-4xl font-bold text-white">
        {title}
      </Text>
    </View>
  );
}
