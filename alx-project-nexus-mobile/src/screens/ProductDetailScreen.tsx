import { View, Text, Image, ScrollView } from "react-native";

export default function ProductDetailScreen({ route }: any) {
  const { product } = route.params;

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Image
        source={{ uri: product.image }}
        className="h-64 w-full rounded-2xl"
        resizeMode="contain"
      />

      <Text className="text-2xl font-bold mt-4">{product.title}</Text>

      <Text className="text-lg text-gray-500 mt-2">{product.category}</Text>

      <Text className="text-2xl font-bold mt-4">${product.price}</Text>

      <Text className="mt-4 text-gray-700 leading-6">
        {product.description}
      </Text>
    </ScrollView>
  );
}
