import * as React from "react";
import { Dimensions } from "react-native";
import { Text, View } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Bookmark } from "@/components/ui/icons/bookmark";
import { Clock } from "@/components/ui/icons/clock";
import { Essay } from "@/components/ui/icons/essay";
import { Headphone } from "@/components/ui/icons/headphone";
import { Pencil } from "@/components/ui/icons/pencil";
import { XCircle } from "@/components/ui/icons/x-circle";
import { translate } from "@/lib/i18n";

const { width } = Dimensions.get("window");
const CARD_SIZE = (width - 32 - 24) / 3;

export function NavigationGrid() {
  const items = [
    {
      id: "1",
      txKey: "home.quiz",
      icon: Pencil,
      iconColor: "#2563EB",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
      textColor: "text-blue-600 dark:text-blue-600",
    },
    {
      id: "2",
      txKey: "home.essay-test",
      icon: Essay,
      iconColor: "#16A34A",
      bgColor: "bg-success-50",
      borderColor: "border-success-100",
      textColor: "text-success-600 dark:text-success-600",
    },
    {
      id: "3",
      txKey: "home.history",
      icon: Clock,
      iconColor: "#D97706",
      bgColor: "bg-warning-50",
      borderColor: "border-warning-100",
      textColor: "text-warning-600 dark:text-warning-600",
    },
    {
      id: "4",
      txKey: "home.support",
      icon: Headphone,
      iconColor: "#7C3AED",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100",
      textColor: "text-purple-600 dark:text-purple-600",
    },
    {
      id: "5",
      txKey: "home.wrong-answers",
      icon: XCircle,
      iconColor: "#DC2626",
      bgColor: "bg-danger-50",
      borderColor: "border-danger-100",
      textColor: "text-danger-600 dark:text-danger-600",
    },
    {
      id: "6",
      txKey: "home.bookmark",
      icon: Bookmark,
      iconColor: "#0D9488",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-100",
      textColor: "text-teal-600 dark:text-teal-600",
    },
  ] as const;

  return (
    <View className="mt-4 flex-row flex-wrap justify-between">
      {items.map((item) => {
        const IconComponent = item.icon;
        const translatedTitle = translate(item.txKey as any);

        return (
          <Button
            key={item.id}
            variant="ghost"
            fullWidth={false}
            onPress={() => console.log(`Pressed ${translatedTitle}`)}
            style={{ width: CARD_SIZE, height: CARD_SIZE }}
            className={`my-2 ${item.bgColor} border ${item.borderColor} items-center justify-center rounded-2xl p-0`}
          >
            <View className="items-center justify-center px-2">
              <View className="mb-2">
                <IconComponent color={item.iconColor} width={24} height={24} />
              </View>

              <Text
                className={`text-center text-xs font-bold ${item.textColor}`}
              >
                {translatedTitle}
              </Text>
            </View>
          </Button>
        );
      })}
    </View>
  );
}
