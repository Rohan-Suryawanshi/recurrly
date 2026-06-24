import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import {styled} from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/onbording" className='mt-4 bg-primary text-white p-4 rounded-2xl'>Go to onbording</Link>
      <Link href="/(auth)/sign-in" className='mt-4 bg-primary text-white p-4 rounded-2xl'>Go to Login</Link>
    </SafeAreaView>
  );
}