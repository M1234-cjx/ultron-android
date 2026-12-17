
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

export async function startListening() {
  const permission =
    await ExpoSpeechRecognitionModule.requestPermissionsAsync();

  if (!permission.granted) {
    throw new Error("Microphone permission denied");
  }

  ExpoSpeechRecognitionModule.start({
    lang: "bn-BD",
    interimResults: true,
    continuous: false,
  });
}

export function stopListening() {
  ExpoSpeechRecognitionModule.stop();
}
