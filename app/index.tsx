import { View, Text, TouchableOpacity } from "react-native";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function HomeScreen() {
  const count = useQuery(api.counter.get) ?? 0;
  const increment = useMutation(api.counter.increment);

  return (
    <View className="flex-1 justify-center items-center bg-slate-900">
      <Text className="text-8xl font-bold text-white mb-10">{count}</Text>

      <TouchableOpacity
        onPress={() => increment()}
        className="bg-blue-600 px-8 py-4 rounded-full active:opacity-80"
      >
        <Text className="text-white text-xl font-bold">Count Up</Text>
      </TouchableOpacity>
    </View>
  );
}
