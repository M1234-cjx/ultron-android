
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from "react-native";

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

export default function App() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");

  const pulse = useRef(new Animated.Value(0)).current;

  useSpeechRecognitionEvent("start", () => {
    setListening(true);
    setError("");
  });

  useSpeechRecognitionEvent("end", () => {
    setListening(false);
  });

  useSpeechRecognitionEvent("result", (event) => {
    setTranscript(event.results[0]?.transcript || "");
  });

  useSpeechRecognitionEvent("error", (event) => {
    setListening(false);
    setError(event.message || "ভয়েস বুঝতে সমস্যা হয়েছে");
  });

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [pulse]);

  const startVoice = async () => {
    try {
      setError("");
      setTranscript("");

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setError("মাইক্রোফোন ব্যবহারের অনুমতি দিন");
        return;
      }

      ExpoSpeechRecognitionModule.start({
        lang: "bn-BD",
        interimResults: true,
        continuous: false,
      });
    } catch (e) {
      setError("ভয়েস চালু করা যায়নি। আবার চেষ্টা করুন।");
    }
  };

  const stopVoice = () => {
    ExpoSpeechRecognitionModule.stop();
  };

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1.08],
  });

  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.28, 0.75],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#080808" />

      <View style={styles.container}>
        <View style={styles.top}>
          <View>
            <Text style={styles.kicker}>PERSONAL AI SYSTEM</Text>
            <Text style={styles.brand}>
              ULTRON<Text style={styles.dot}>.</Text>
            </Text>
          </View>

          <View style={styles.online}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>অনলাইন</Text>
          </View>
        </View>

        <View style={styles.center}>
          <Animated.View
            style={[
              styles.outerGlow,
              {
                opacity: glowOpacity,
                transform: [{ scale }],
              },
            ]}
          />

          <Animated.View
            style={[styles.coreRing, { transform: [{ scale }] }]}
          >
            <View style={styles.coreInner}>
              <Text style={styles.coreMark}>U</Text>
              <Text style={styles.coreLabel}>AI CORE</Text>
            </View>
          </Animated.View>

          <Text style={styles.greeting}>স্বাগতম, বস</Text>

          <Text style={styles.status}>
            {listening
              ? "শুনছি, বস..."
              : "আপনার নির্দেশের অপেক্ষায়"}
          </Text>

          <ScrollView style={styles.transcriptBox}>
            <Text style={styles.transcriptTitle}>
              আপনার কথা:
            </Text>
            <Text style={styles.transcript}>
              {transcript || "এখনো কিছু বলা হয়নি"}
            </Text>
            {!!error && (
              <Text style={styles.error}>{error}</Text>
            )}
          </ScrollView>
        </View>

        <View style={styles.bottom}>
          <Pressable
            accessibilityRole="button"
            onPress={listening ? stopVoice : startVoice}
            style={({ pressed }) => [
              styles.micButton,
              pressed && styles.pressed,
              listening && styles.micActive,
            ]}
          >
            <Text style={styles.micIcon}>🎙</Text>
            <Text style={styles.micText}>
              {listening ? "শোনা বন্ধ করুন" : "কথা বলতে চাপ দিন"}
            </Text>
          </Pressable>

          <Text style={styles.hint}>
            ULTRON v1.0 • বাংলা AI সহকারী
          </Text>

          <Text style={styles.note}>
            VOICE ENGINE ACTIVATED
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#080808",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 18,
    justifyContent: "space-between",
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  kicker: {
    color: "#8b5555",
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: "700",
  },
  brand: {
    color: "#f4eeee",
    fontSize: 31,
    fontWeight: "900",
    letterSpacing: 4,
    marginTop: 5,
  },
  dot: {
    color: "#f02b36",
  },
  online: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#512026",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#ff3945",
    marginRight: 7,
  },
  onlineText: {
    color: "#d9a5a8",
    fontSize: 11,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  outerGlow: {
    position: "absolute",
    width: 270,
    height: 270,
    borderRadius: 135,
    backgroundColor: "#a20c19",
  },
  coreRing: {
    width: 218,
    height: 218,
    borderRadius: 109,
    borderWidth: 2,
    borderColor: "#d52a35",
    backgroundColor: "#16090b",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ff1d2d",
    shadowOpacity: 0.8,
    shadowRadius: 28,
    elevation: 18,
  },
  coreInner: {
    width: 178,
    height: 178,
    borderRadius: 89,
    borderWidth: 1,
    borderColor: "#76202a",
    backgroundColor: "#0c0a0b",
    alignItems: "center",
    justifyContent: "center",
  },
  coreMark: {
    color: "#ff3441",
    fontSize: 78,
    fontWeight: "200",
    textShadowColor: "#ff1b2a",
    textShadowRadius: 20,
  },
  coreLabel: {
    color: "#a96b70",
    fontSize: 9,
    letterSpacing: 4,
    marginTop: -5,
  },
  greeting: {
    color: "#f5eeee",
    fontSize: 25,
    fontWeight: "700",
    marginTop: 35,
  },
  status: {
    color: "#a98d90",
    fontSize: 14,
    marginTop: 10,
  },
  transcriptBox: {
    width: "100%",
    maxHeight: 110,
    marginTop: 18,
    padding: 12,
    backgroundColor: "#160d0f",
    borderRadius: 12,
  },
  transcriptTitle: {
    color: "#ff5965",
    fontSize: 12,
    fontWeight: "700",
  },
  transcript: {
    color: "#ffffff",
    fontSize: 15,
    marginTop: 7,
  },
  error: {
    color: "#ff5965",
    fontSize: 12,
    marginTop: 8,
  },
  bottom: {
    alignItems: "center",
  },
  micButton: {
    width: "100%",
    minHeight: 64,
    borderRadius: 18,
    backgroundColor: "#a20f1c",
    borderWidth: 1,
    borderColor: "#ed3b47",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#e21b2b",
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  micActive: {
    backgroundColor: "#501018",
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  micIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  micText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  hint: {
    color: "#77585b",
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 23,
  },
  note: {
    color: "#554447",
    fontSize: 10,
    marginTop: 7,
  },
});
