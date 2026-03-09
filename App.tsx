import { SafeAreaView } from "react-native-safe-area-context"
import { AppNavigator } from "./src/navigation/AppNavigator"
import Toast from "react-native-toast-message"
import React from "react"

export default function App() {
  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <AppNavigator />
      </SafeAreaView>

      <Toast />
    </>
  )
}