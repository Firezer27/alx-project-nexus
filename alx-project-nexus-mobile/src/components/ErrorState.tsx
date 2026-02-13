import { View, Text, Button } from "react-native";

interface Props {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-red-500 mb-4">{message}</Text>
      <Button title="Retry" onPress={onRetry} />
    </View>
  );
}
