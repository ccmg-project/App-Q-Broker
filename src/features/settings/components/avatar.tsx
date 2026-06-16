import * as React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ClipboardCheck } from '@/components/ui/icons/clipboard-check';
import { UserCircle } from '@/components/ui/icons/user-circle';

import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';

type AvatarProps = {
  src?: string;
  name: string;
  userId?: string;
  onCopyId?: () => void;
  onPress?: () => void;
};

export const ProfileHeader: React.FC<AvatarProps> = ({
  src,
  name,
  userId,
  onCopyId,
  onPress,
}) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <View style={styles.headerContainer}>
      <Container
        onPress={onPress}
        activeOpacity={0.85}
        style={styles.avatarOuterRing}
      >
        {src
          ? (
              <Image source={{ uri: src }} style={styles.avatarImage} />
            )
          : (
              <View style={styles.fallbackBg}>
                <UserCircle width={70} height={70} color="#A0AEC0" />
              </View>
            )}
      </Container>

      <Text style={styles.userNameText}>{name}</Text>

      {userId && (
        <TouchableOpacity
          onPress={onCopyId}
          activeOpacity={0.7}
          style={styles.idBadgeContainer}
        >
          <Text style={styles.idBadgeText}>
            ID:
            {userId}
          </Text>
          <View style={styles.iconWrapper}>
            <ClipboardCheck width={14} height={14} color="#A0AEC0" />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    backgroundColor: 'transparent',
  },
  avatarOuterRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.06)',
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 66,
    resizeMode: 'cover',
  },
  fallbackBg: {
    width: '100%',
    height: '100%',
    borderRadius: 66,
    backgroundColor: '#F4F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userNameText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A253C',
    marginTop: 16,
    textAlign: 'center',
  },
  idBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: 10,
  },
  idBadgeText: {
    fontSize: 13,
    color: '#718096',
    fontWeight: '500',
  },
  iconWrapper: {
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
