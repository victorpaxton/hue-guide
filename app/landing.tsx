import { Stack } from "expo-router";
import HueGuideLanding from "@/components/HueGuideLanding";

export default function LandingPage() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <HueGuideLanding />
    </>
  );
}