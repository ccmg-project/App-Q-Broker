import type { ImageProps } from 'react-native';
import { Image as RNImage } from 'react-native';

const bgAuth = require('../../../../assets/auth/bg-auth.png');

type Props = {
  testID: string;
};

export function AuthBackground({ testID }: Props) {
  return (
    <RNImage
      resizeMode="stretch"
      source={bgAuth as ImageProps['source']}
      style={{
        height: 235,
        left: 0,
        position: 'absolute',
        top: 0,
        width: 340,
      }}
      testID={testID}
    />
  );
}
