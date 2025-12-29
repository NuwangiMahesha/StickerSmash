import { Stack } from "expo-router";

export default function RootLayout() {
  return(
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerTitle:"StickerSmash",}}/>
      
      <Stack.Screen name="+not-found" options={{headerShown:false}}/>
    </Stack>
  );
}
