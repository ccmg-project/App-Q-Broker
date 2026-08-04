import { View, Text } from '@/components/ui';
import type { RankingPointRules } from '../ranking-types';

interface PointRulesSectionProps {
  rules: RankingPointRules;
}

export const PointRulesSection: React.FC<PointRulesSectionProps> = ({
  rules,
}) => {
  const basicRules = [
    {
      title: 'Đăng nhập hàng ngày',
      desc: 'Lần đầu truy cập ứng dụng trong ngày',
      points: rules.dailyLogin,
    },
    {
      title: 'Trả lời đúng câu hỏi',
      desc: 'Mỗi câu trả lời đúng bài ôn tập / thi thử',
      points: rules.correctQuestion,
    },
    {
      title: 'Hoàn thành bài học tương tác',
      desc: 'Đọc và tương tác xong chương bài học',
      points: rules.interactiveLessonComplete,
    },
    {
      title: 'Hoàn thành bài học Video',
      desc: 'Xem đầy đủ nội dung video hướng dẫn',
      points: rules.videoLessonComplete,
    },
    {
      title: 'Vượt qua Mini Game',
      desc: 'Hoàn tất lượt chơi thử thách mini game',
      points: rules.miniGameComplete,
    },
  ];

  const streakMilestones = Object.entries(rules.learningStreak || {})
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([days, points]) => ({
      days: Number(days),
      points,
    }));

  return (
    <View className="flex-col gap-5 pb-8">
      {/* Rules List */}
      <View>
        <Text className="text-xs font-bold text-slate-400 uppercase mb-2 px-1">
          Hành động nhận điểm
        </Text>
        <View className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
          {basicRules.map((rule, idx) => (
            <View
              key={idx}
              className={`flex-row items-start justify-between p-3 ${
                idx < basicRules.length - 1 ? 'border-b border-neutral-100' : ''
              }`}
            >
              <View className="flex-1 pr-3">
                <Text className="text-sm font-medium text-neutral-900">
                  {rule.title}
                </Text>
                <Text className="text-xs text-slate-400 mt-1">
                  {rule.desc}
                </Text>
              </View>
              <Text className="text-sm font-semibold text-emerald-600">
                +{rule.points} XP
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Streak Milestones */}
      <View>
        <Text className="text-xs font-bold text-slate-400 uppercase mb-2 px-1">
          Thưởng chuỗi chuyên cần (streak)
        </Text>
        <View className="bg-white rounded-xl border border-neutral-100 p-3">
          <View className="flex-row flex-wrap gap-2">
            {streakMilestones.map((item) => (
              <View
                key={item.days}
                className="flex-1 min-w-[22%] bg-slate-50 rounded-lg py-3 px-2 border border-slate-100 items-center"
              >
                <Text className="text-xs text-slate-500">
                  {item.days} ngày
                </Text>
                <Text className="text-sm font-bold text-orange-600 mt-1">
                  +{item.points} XP
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};
