import Toast from "react-native-toast-message"

export const useToast = () => {

  const success = (message: string) => {
    Toast.show({
      type: "success",
      text1: message
    })
  }

  const error = (message: string) => {
    Toast.show({
      type: "error",
      text1: message
    })
  }

  const info = (message: string) => {
    Toast.show({
      type: "info",
      text1: message
    })
  }

  return {
    success,
    error,
    info
  }
}