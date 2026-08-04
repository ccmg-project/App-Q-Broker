import type { LearningStreakOverview } from '../ranking-types';
import { translate } from '@/lib/i18n';
import { Fire, Gift } from '@/components/ui/icons';
import { ScrollView, Text, View } from '@/components/ui';

const getDayReward = (day: number): number => {
  if (day === 3) return 50;
  if (day === 7) return 150;
  if (day === 15) return 300;
  if (day === 30) return 700;
  return 10;
};

const getMilestoneReward = (milestone: number): number => {
  if (milestone === 3) return 50;
  if (milestone === 7) return 150;
  if (milestone === 15) return 300;
  if (milestone === 30) return 700;
  return 0;
};

interface StreakDayCardProps {
  day: number;
  currentStreak: number;
  isTodayDone: boolean;
}

function StreakDayCard({ day, currentStreak, isTodayDone }: StreakDayCardProps) {
  const isCompleted = day < currentStreak || (day === currentStreak && isTodayDone);
  const isCurrent = day === currentStreak && !isTodayDone;
  const isMilestone = day === 3 || day === 7 || day === 15 || day === 30;
  const rewardPoints = getDayReward(day);

  let cardBg = '#F8FAFC';
  let cardBorder = '#E2E8F0';
  let cardBorderStyle: 'solid' | 'dashed' = 'solid';
  let cardScale = 1;

  if (isCompleted) {
    cardBg = 'rgba(255, 237, 213, 0.2)';
    cardBorder = 'rgba(253, 230, 138, 0.5)';
  } else if (isCurrent) {
    cardBg = 'rgba(254, 243, 199, 0.2)';
    cardBorder = '#FDE68A';
    cardBorderStyle = 'dashed';
    cardScale = 1.03;
  } else {
    cardBg = 'rgba(241, 245, 249, 0.3)';
    cardBorder = 'rgba(241, 245, 249, 0.5)';
  }

  let dayTextColor = '#94A3B8';
  if (isCompleted) dayTextColor = '#F97316';
  else if (isCurrent) dayTextColor = '#D97706';

  let circleBg = '#F1F5F9';
  let iconColor = '#CBD5E1';
  if (isCompleted) {
    circleBg = '#F97316';
    iconColor = '#FFFFFF';
  } else if (isCurrent) {
    circleBg = '#FEF3C7';
    iconColor = '#F59E0B';
  } else if (isMilestone) {
    iconColor = '#94A3B8';
  }

  let rewardTextColor = '#64748B';
  if (isCompleted) rewardTextColor = '#EA580C';
  else if (isCurrent) rewardTextColor = '#D97706';

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 4,
        borderRadius: 12,
        backgroundColor: cardBg,
        borderColor: cardBorder,
        borderStyle: cardBorderStyle,
        borderWidth: 1,
        minWidth: 48,
        transform: [{ scale: cardScale }],
      }}
    >
      <Text
        style={{
          color: dayTextColor,
          fontSize: 9,
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          marginBottom: 6,
        }}
      >
        {translate('streak.dayPrefix')}{day}
      </Text>

      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: circleBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginVertical: 4,
        }}
      >
        {isCompleted ? (
          <Fire color={iconColor} width={16} height={16} />
        ) : isMilestone ? (
          <Gift color={iconColor} width={16} height={16} />
        ) : (
          <Fire color={iconColor} width={16} height={16} />
        )}
      </View>

      <Text
        style={{
          color: rewardTextColor,
          fontSize: 9,
          fontWeight: '900',
          marginTop: 4,
        }}
      >
        +{rewardPoints}
      </Text>
    </View>
  );
}

interface MilestoneNodeProps {
  milestone: number;
  currentStreak: number;
  nextMilestone: number | null;
}

function MilestoneNode({ milestone, currentStreak, nextMilestone }: MilestoneNodeProps) {
  const isMilestoneReached = currentStreak >= milestone;
  const isNext = nextMilestone === milestone;
  const reward = getMilestoneReward(milestone);

  let circleBg = '#FFFFFF';
  let circleBorder = '#E2E8F0';
  let textColor = '#94A3B8';
  let scale = 1;

  if (isMilestoneReached) {
    circleBg = '#F97316';
    circleBorder = '#EA580C';
    textColor = '#FFFFFF';
  } else if (isNext) {
    circleBg = '#FFFFFF';
    circleBorder = '#FB923C';
    textColor = '#EA580C';
    scale = 1.1;
  }

  let rewardColor = '#94A3B8';
  if (isMilestoneReached) rewardColor = '#EA580C';
  else if (isNext) rewardColor = '#F97316';

  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: circleBg,
          borderWidth: 1,
          borderColor: circleBorder,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale }],
        }}
      >
        <Text
          style={{
            color: textColor,
            fontSize: 10,
            fontWeight: 'bold',
          }}
        >
          {isMilestoneReached ? '✓' : milestone}
        </Text>
      </View>

      <Text
        style={{
          color: rewardColor,
          fontSize: 9,
          fontWeight: 'bold',
          marginTop: 6,
        }}
      >
        +{reward}
      </Text>
      <Text
        style={{
          color: '#94A3B8',
          fontSize: 8,
          fontWeight: 'bold',
          marginTop: 4,
        }}
      >
        {translate('streak.milestoneLabel', { days: milestone })}
      </Text>
    </View>
  );
}

interface DailyStreakBoardProps {
  streak: LearningStreakOverview | null;
  loading: boolean;
}

export function DailyStreakBoard({ streak, loading }: DailyStreakBoardProps) {
  if (loading) {
    return (
      <View
        style={{
          marginHorizontal: 16,
          marginVertical: 8,
          padding: 16,
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        }}
      >
        <View
          style={{
            height: 20,
            width: 128,
            backgroundColor: '#E2E8F0',
            borderRadius: 4,
            marginBottom: 16,
          }}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <View
              key={idx}
              style={{
                flex: 1,
                height: 64,
                backgroundColor: '#F1F5F9',
                borderRadius: 8,
              }}
            />
          ))}
        </View>
      </View>
    );
  }

  if (!streak) return null;

  const currentStreak = streak.currentStreakDays;
  const isTodayDone = streak.todayCompleted;

  const cycleIndex = Math.floor((Math.max(1, currentStreak) - 1) / 7);
  const startDay = cycleIndex * 7 + 1;
  const days = Array.from({ length: 7 }, (_, i) => startDay + i);

  const getProgressPercent = (): number => {
    if (currentStreak < 3) return 0;
    if (currentStreak >= 30) return 100;

    if (currentStreak >= 3 && currentStreak < 7) {
      return ((currentStreak - 3) / (7 - 3)) * 33.3;
    }
    if (currentStreak >= 7 && currentStreak < 15) {
      return 33.3 + ((currentStreak - 7) / (15 - 7)) * 33.3;
    }
    if (currentStreak >= 15 && currentStreak < 30) {
      return 66.6 + ((currentStreak - 15) / (30 - 15)) * 33.3;
    }
    return 0;
  };

  const progressPercent = getProgressPercent();

  return (
    <View
      style={{
        // marginHorizontal: 16,
        marginVertical: 8,
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F8FAFC',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Fire color="#F97316" width={18} height={18} />
          <Text style={{ fontWeight: 'bold', fontSize: 14, color: '#1E293B' }}>
            {translate('streak.title')}
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 8 }}
      >
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {days.map((day) => (
            <StreakDayCard
              key={day}
              day={day}
              currentStreak={currentStreak}
              isTodayDone={isTodayDone}
            />
          ))}
        </View>
      </ScrollView>

      <View
        style={{
          marginTop: 20,
          paddingTop: 16,
          borderTopWidth: 1,
          borderTopColor: '#F8FAFC',
        }}
      >
        <Text
          style={{
            fontWeight: 'bold',
            fontSize: 11,
            color: '#64748B',
            marginBottom: 16,
          }}
        >
          {translate('streak.milestonesTitle')}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 10,
            position: 'relative',
          }}
        >
          <View
            style={{
              position: 'absolute',
              left: 20,
              right: 20,
              top: 14,
              height: 3,
              backgroundColor: '#F1F5F9',
              borderRadius: 2,
            }}
          />
          <View
            style={{
              position: 'absolute',
              left: 20,
              top: 14,
              height: 3,
              width: `${progressPercent}%`,
              backgroundColor: '#FB923C',
              borderRadius: 2,
            }}
          />
          {[3, 7, 15, 30].map((milestone) => (
            <MilestoneNode
              key={milestone}
              milestone={milestone}
              currentStreak={currentStreak}
              nextMilestone={streak.nextMilestone}
            />
          ))}
        </View>
      </View>

      {streak.longestStreakDays > 0 && (
        <View
          style={{
            marginTop: 16,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: '#F8FAFC',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: '#94A3B8', fontWeight: 'bold' }}>
              {translate('streak.longestStreakPrefix')}
            </Text>
            <Text style={{ fontSize: 10, color: '#F97316', fontWeight: '900' }}>
              {streak.longestStreakDays}
            </Text>
            <Text style={{ fontSize: 10, color: '#94A3B8', fontWeight: 'bold' }}>
              {translate('streak.longestStreakSuffix')}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
