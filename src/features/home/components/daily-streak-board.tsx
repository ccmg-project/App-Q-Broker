import type { LearningStreakOverview } from '../ranking-types';
import { ScrollView, Text, View } from '@/components/ui';
import { Fire, Gift } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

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
    'flex-1 items-center py-2 px-1 rounded-xl border min-w-12',
    isCompleted ? 'bg-orange-100/20 border-amber-300/50' : '',
    isCurrent ? 'bg-amber-100/20 border-dashed border-amber-300 scale-105' : '',
    !isCompleted && !isCurrent ? 'bg-slate-100/30 border-slate-200/50' : '',
  ].filter(Boolean).join(' ');

  const dayTextClasses = [
    'text-[9px] font-bold uppercase tracking-wide mb-1.5',
    isCompleted ? 'text-orange-500' : '',
    isCurrent ? 'text-amber-600' : '',
    !isCompleted && !isCurrent ? 'text-slate-400' : '',
  ].filter(Boolean).join(' ');

  const circleClasses = [
    'w-8 h-8 rounded-full items-center justify-center my-1',
    isCompleted ? 'bg-orange-500' : '',
    isCurrent ? 'bg-amber-100' : '',
    !isCompleted && !isCurrent ? 'bg-slate-100' : '',
  ].filter(Boolean).join(' ');

  const iconColor = isCompleted ? '#FFFFFF' : isCurrent ? '#F59E0B' : isMilestone ? '#94A3B8' : '#CBD5E1';

  const rewardTextClasses = [
    'text-[9px] font-black mt-1',
    isCompleted ? 'text-orange-600' : '',
    isCurrent ? 'text-amber-600' : '',
    !isCompleted && !isCurrent ? 'text-slate-500' : '',
  ].filter(Boolean).join(' ');

  return (
    <View className={cardClasses}>
      <Text className={dayTextClasses}>
        {translate('streak.dayPrefix')}
        {day}
      </Text>

      <View className={circleClasses}>
        {isCompleted
          ? (
              <Fire color={iconColor} width={16} height={16} />
            )
          : isMilestone
            ? (
                <Gift color={iconColor} width={16} height={16} />
              )
            : (
                <Fire color={iconColor} width={16} height={16} />
              )}
      </View>

      <Text className={rewardTextClasses}>
        +
        {rewardPoints}
      </Text>
    </View>
  );
}

type MilestoneNodeProps = {
  milestone: number;
  currentStreak: number;
  nextMilestone: number | null;
};

function MilestoneNode({ milestone, currentStreak, nextMilestone }: MilestoneNodeProps) {
  const isMilestoneReached = currentStreak >= milestone;
  const isNext = nextMilestone === milestone;
  const reward = getMilestoneReward(milestone);

  const circleClasses = [
    'w-7 h-7 rounded-full items-center justify-center border',
    isMilestoneReached ? 'bg-orange-500 border-orange-600' : '',
    isNext ? 'bg-white border-orange-400 scale-110' : '',
    !isMilestoneReached && !isNext ? 'bg-white border-slate-200' : '',
  ].filter(Boolean).join(' ');

  const textColor = isMilestoneReached ? '#FFFFFF' : isNext ? '#EA580C' : '#94A3B8';

  const rewardColor = isMilestoneReached ? '#EA580C' : isNext ? '#F97316' : '#94A3B8';

  return (
    <View className="items-center">
      <View className={circleClasses}>
        <Text className="text-[10px] font-bold" style={{ color: textColor }}>
          {isMilestoneReached ? '✓' : milestone}
        </Text>
      </View>

      <Text className="mt-1.5 text-[9px] font-bold" style={{ color: rewardColor }}>
        +
        {reward}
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
      <View className="mx-4 my-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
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
          <Fire color="#F97316" width={18} height={18} />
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
            style={{ width: `${progressPercent}%`, backgroundColor: '#FB923C' }}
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
