import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from '@/components/ui';
import { FocusAwareStatusBar } from '@/components/ui/focus-aware-status-bar';
import { PoweredByFooter } from '@/components/powered-by-footer';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft } from '@/components/ui/icons';
import {
  DailyCapBanner,
  PointRulesSection,
  TierListSection,
} from './components';
import type {
  RankingConfigResponse,
} from './ranking-types';

type TabKey = 'rules' | 'tiers';

interface RankingRulesScreenProps {
  currentTierCode?: string;
}

export function RankingRulesScreen({ currentTierCode = 'Silver' }: RankingRulesScreenProps) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('rules');
  const config: RankingConfigResponse = {
    dailyPointCap: 3000,
    pointRules: {
      dailyLogin: 10,
      correctQuestion: 2,
      interactiveLessonComplete: 60,
      videoLessonComplete: 30,
      miniGameComplete: 40,
      miniGameFirstCompletionBonus: 20,
      miniGamePerfectBonus: 30,
      learningStreak: {
        3: 50,
        7: 150,
        15: 300,
        30: 700,
      },
    },
    tiers: [
      { code: 'bronze_i', name: 'Đồng I', threshold: 0, order: 1 },
      { code: 'bronze_ii', name: 'Đồng II', threshold: 500, order: 2 },
      { code: 'bronze_iii', name: 'Đồng III', threshold: 2000, order: 3 },
      { code: 'silver_i', name: 'Bạc I', threshold: 5000, order: 4 },
      { code: 'silver_ii', name: 'Bạc II', threshold: 10000, order: 5 },
      { code: 'silver_iii', name: 'Bạc III', threshold: 20000, order: 6 },
      { code: 'gold_i', name: 'Vàng I', threshold: 40000, order: 7 },
      { code: 'gold_ii', name: 'Vàng II', threshold: 70000, order: 8 },
      { code: 'gold_iii', name: 'Vàng III', threshold: 120000, order: 9 },
      { code: 'platinum_i', name: 'Bạch Kim I', threshold: 200000, order: 10 },
      { code: 'platinum_ii', name: 'Bạch Kim II', threshold: 350000, order: 11 },
      { code: 'platinum_iii', name: 'Bạch Kim III', threshold: 550000, order: 12 },
      { code: 'diamond_i', name: 'Kim Cương I', threshold: 850000, order: 13 },
      { code: 'diamond_ii', name: 'Kim Cương II', threshold: 1300000, order: 14 },
      { code: 'diamond_iii', name: 'Kim Cương III', threshold: 2000000, order: 15 },
      { code: 'master_i', name: 'Cao Thủ I', threshold: 3000000, order: 16 },
      { code: 'master_ii', name: 'Cao Thủ II', threshold: 4500000, order: 17 },
      { code: 'master_iii', name: 'Cao Thủ III', threshold: 6500000, order: 18 },
      { code: 'legend', name: 'Huyền Thoại', threshold: 10000000, order: 19 },
    ],
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const tabLabels: Record<TabKey, string> = {
    rules: 'Quy tắc tích điểm',
    tiers: 'Cấp bậc',
  };

  return (
    <View className="flex-1 bg-slate-50">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={handleBack} className="p-2" hitSlop={8}>
          <ChevronLeft color="#64748B" width={24} height={24} />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900">
          Quy Tắc Xếp Hạng
        </Text>
        <View className="w-14" />
      </View>

      {/* Daily Cap Banner */}
      <DailyCapBanner cap={config.dailyPointCap} />

      {/* Tab Bar */}
      <View
        className="flex-row bg-white px-4 py-2.5 border-b border-neutral-100"
      >
        <View
          className="flex-1 flex-row bg-slate-50 p-0.5 rounded-full border border-neutral-100"
        >
          {(['rules', 'tiers'] as TabKey[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`flex-1 flex-row items-center justify-center py-1.5 px-3 rounded-full ${isActive ? 'bg-white shadow-sm' : ''}`}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '600',
                    color: isActive ? '#1E40AF' : '#94A3B8',
                  }}
                >
                  {tabLabels[tab]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 48 }}
      >
        {activeTab === 'rules' ? (
          <PointRulesSection rules={config.pointRules} />
        ) : (
          <TierListSection tiers={config.tiers} currentTierCode={currentTierCode} />
        )}
        <PoweredByFooter className="items-center" />
      </ScrollView>
    </View>
  );
}
