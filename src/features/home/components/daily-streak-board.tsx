import type { IconName } from 'react-native-remix-icon';
import type { LearningStreakOverview } from '../ranking-types';
import { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-remix-icon';
import { ScrollView, Text, View } from '@/components/ui';
import { translate } from '@/lib/i18n';

// Localized reward table (Day 3 → 50, Day 7 → 150, Day 15 → 300, Day 30 → 700, others → 10)
function getDayReward(day: number): number {
  if (day === 3)
    return 50;
  if (day === 7)
    return 150;
  if (day === 15)
    return 300;
  if (day === 30)
    return 700;
  return 10;
}

function getMilestoneReward(milestone: number): number {
  if (milestone === 3)
    return 50;
  if (milestone === 7)
    return 150;
  if (milestone === 15)
    return 300;
  if (milestone === 30)
    return 700;
  return 0;
}

// Animated wrapper quanh <Icon> để tái tạo `animate-pulse` / `animate-bounce` của template.
type AnimatedIconProps = {
  name: IconName;
  color: string;
  size: number;
  animation?: 'pulse' | 'bounce' | 'none';
  style?: object;
};

function AnimatedIcon({ name, color, size, animation = 'none', style }: AnimatedIconProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (animation === 'none') {
      progress.value = 0;
      return;
    }
    // Bounce: translateY 0 → -3 → 0 lặp lại. Pulse: opacity 1 → 0.6 → 1 lặp lại.
    progress.value = withRepeat(
      withTiming(1, { duration: 800, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [animation, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    if (animation === 'bounce') {
      return { transform: [{ translateY: -progress.value * 3 }] };
    }
    if (animation === 'pulse') {
      return { opacity: 1 - progress.value * 0.35 };
    }
    return {};
  });

  return (
    <Animated.View style={animatedStyle}>
      <Icon name={name} size={size} color={color} {...(style ?? {})} />
    </Animated.View>
  );
}

type StreakDayCardProps = {
  day: number;
  currentStreak: number;
  isTodayDone: boolean;
};

function StreakDayCard({ day, currentStreak, isTodayDone }: StreakDayCardProps) {
  const isCompleted = day < currentStreak || (day === currentStreak && isTodayDone);
  const isCurrent = day === currentStreak && !isTodayDone;
  const isMilestone = day === 3 || day === 7 || day === 15 || day === 30;
  const rewardPoints = getDayReward(day);

  const cardClasses = [
    'flex-1 min-w-12 flex-shrink-0 items-center rounded-xl border py-2 px-1',
    isCompleted ? 'border-orange-200/50 bg-orange-100/20' : '',
    isCurrent ? 'border-amber-300 border-dashed bg-amber-100/20 scale-105' : '',
    !isCompleted && !isCurrent ? 'border-slate-200/50 bg-slate-100/30' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const dayTextClasses = [
    'mb-1.5 text-[9px] font-bold uppercase tracking-wide',
    isCompleted ? 'text-orange-500' : '',
    isCurrent ? 'font-extrabold text-amber-600' : '',
    !isCompleted && !isCurrent ? 'text-slate-400' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const circleClasses = [
    'my-1 size-8 items-center justify-center rounded-full',
    isCompleted ? 'bg-orange-500' : '',
    isCurrent ? 'border border-amber-200 bg-amber-50' : '',
    !isCompleted && !isCurrent ? 'bg-slate-100' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Icon selection mirrors template (RiFireFill / RiGift2Fill):
  // - completed → fire-fill trắng với drop-shadow nhẹ
  // - current + milestone → gift-2-fill vàng bouncing
  // - current + !milestone → fire-fill vàng pulsing
  // - future milestone → gift-2-fill xám
  // - future ngày thường → fire-fill xám nhạt
  const renderIcon = () => {
    if (isCompleted) {
      return (
        <AnimatedIcon
          name="fire-fill"
          color="#FFFFFF"
          size={16}
          animation="none"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
          }}
        />
      );
    }
    if (isMilestone) {
      return (
        <AnimatedIcon
          name="gift-2-fill"
          color={isCurrent ? '#F59E0B' : '#94A3B8'}
          size={16}
          animation={isCurrent ? 'bounce' : 'none'}
        />
      );
    }
    return (
      <AnimatedIcon
        name="fire-fill"
        color={isCurrent ? '#F59E0B' : '#CBD5E1'}
        size={16}
        animation={isCurrent ? 'pulse' : 'none'}
      />
    );
  };

  const rewardTextClasses = [
    'mt-1 text-[9px] font-black',
    isCompleted ? 'text-orange-600' : '',
    isCurrent ? 'text-amber-600' : '',
    !isCompleted && !isCurrent ? 'text-slate-500' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <View className={cardClasses}>
      <Text className={dayTextClasses}>
        {translate('streak.dayPrefix')}
        {day}
      </Text>

      <View className={circleClasses}>{renderIcon()}</View>

      <Text className={rewardTextClasses}>
        {translate('streak.pointsAwarded', { points: rewardPoints })}
      </Text>
    </View>
  );
}

type MilestoneNodeProps = {
  milestone: number;
  currentStreak: number;
  nextMilestone: number | null;
};

function MilestoneNode({
  milestone,
  currentStreak,
  nextMilestone,
}: MilestoneNodeProps) {
  const isMilestoneReached = currentStreak >= milestone;
  const isNext = nextMilestone === milestone;
  const reward = getMilestoneReward(milestone);

  const circleClasses = [
    'size-7 items-center justify-center rounded-full border',
    isMilestoneReached ? 'border-orange-600 bg-orange-500' : '',
    isNext ? 'scale-110 border-orange-400 bg-white' : '',
    !isMilestoneReached && !isNext ? 'border-slate-200 bg-white' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const textColor = isMilestoneReached
    ? '#FFFFFF'
    : isNext
      ? '#EA580C'
      : '#94A3B8';

  const rewardColor = isMilestoneReached
    ? '#EA580C'
    : isNext
      ? '#F97316'
      : '#94A3B8';

  return (
    <View className="items-center">
      <View className={circleClasses}>
        <Text className="text-[10px] font-bold" style={{ color: textColor }}>
          {isMilestoneReached ? '✓' : milestone}
        </Text>
      </View>

      <Text
        className="mt-1.5 text-[9px] font-bold"
        style={{ color: rewardColor }}
      >
        {translate('streak.pointsAwarded', { points: reward })}
      </Text>
      <Text className="mt-1 text-[8px] font-bold text-slate-400">
        {translate('streak.milestoneLabel', { days: milestone })}
      </Text>
    </View>
  );
}

type DailyStreakBoardProps = {
  streak: LearningStreakOverview | null;
  loading: boolean;
};

export function DailyStreakBoard({ streak, loading }: DailyStreakBoardProps) {
  if (loading) {
    return (
      <View className="my-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <View className="mb-4 h-5 w-32 rounded-sm bg-slate-200" />
        <View className="flex-row justify-between gap-2">
          {[1, 2, 3, 4, 5, 6, 7].map(idx => (
            <View
              key={idx}
              className="h-16 flex-1 rounded-lg bg-slate-100"
            />
          ))}
        </View>
      </View>
    );
  }

  if (!streak)
    return null;

  const currentStreak = streak.currentStreakDays;
  const isTodayDone = streak.todayCompleted;

  const cycleIndex = Math.floor((Math.max(1, currentStreak) - 1) / 7);
  const startDay = cycleIndex * 7 + 1;
  const days = Array.from({ length: 7 }, (_, i) => startDay + i);

  // Smooth progress percentage between milestones (3 → 7 → 15 → 30).
  const getProgressPercent = (): number => {
    if (currentStreak < 3)
      return 0;
    if (currentStreak >= 30)
      return 100;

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
    <View className="my-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <View className="mb-3.5 flex-row items-center">
        <View className="flex-row items-center gap-1.5">
          <Icon name="fire-fill" size={18} color="#F97316" />
          <Text className="text-sm font-bold text-slate-800">
            {translate('streak.title')}
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 8 }}
      >
        <View className="flex-row gap-2">
          {days.map(day => (
            <StreakDayCard
              key={day}
              day={day}
              currentStreak={currentStreak}
              isTodayDone={isTodayDone}
            />
          ))}
        </View>
      </ScrollView>

      <View className="mt-5 border-t border-slate-100 pt-4">
        <Text className="mb-4 text-[11px] font-bold text-slate-500">
          {translate('streak.milestonesTitle')}
        </Text>
        <View className="relative flex-row items-center justify-between px-2.5">
          <View className="absolute top-3.5 right-5 left-5 h-0.75 rounded-sm bg-slate-100" />
          <View
            className="absolute top-3.5 left-5 h-0.75 rounded-sm"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: '#FB923C',
            }}
          />
          {[3, 7, 15, 30].map(milestone => (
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
        <View className="mt-4 items-center border-t border-slate-100 pt-3">
          <View className="flex-row items-center">
            <Text className="text-[10px] font-bold text-slate-400">
              {translate('streak.longestStreakPrefix')}
            </Text>
            <Text className="text-[10px] font-black text-orange-500">
              {streak.longestStreakDays}
            </Text>
            <Text className="text-[10px] font-bold text-slate-400">
              {translate('streak.longestStreakSuffix')}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
