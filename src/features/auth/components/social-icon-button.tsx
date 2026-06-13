import type { ComponentProps } from 'react';

import { Image, Pressable } from '@/components/ui';

type Props = {
  source: ComponentProps<typeof Image>['source'];
  testID: string;
};

export function SocialIconButton({ source, testID }: Props) {
  return (
    <Pressable
      className="size-8 items-center justify-center rounded-full bg-white"
      testID={testID}
    >
      <Image className="size-5" contentFit="contain" source={source} />
    </Pressable>
  );
}
