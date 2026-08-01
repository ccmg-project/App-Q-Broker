import type { ComponentProps } from 'react';

import { Image, Pressable } from '@/components/ui';

type Props = {
  source: ComponentProps<typeof Image>['source'];
  testID: string;
  disabled?: boolean;
};

export function SocialIconButton({ source, testID, disabled = false }: Props) {
  return (
    <Pressable
      accessibilityState={{ disabled }}
      className={`size-8 items-center justify-center rounded-full bg-white ${disabled ? 'opacity-50' : ''}`}
      disabled={disabled}
      testID={testID}
    >
      <Image className="size-5" contentFit="contain" source={source} />
    </Pressable>
  );
}
