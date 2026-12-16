# ULTRON Android Starter

বাংলা ভাষার Android AI assistant-এর প্রথম UI prototype। এটি এখনো আসল speech recognition, Gemini response বা ElevenLabs voice চালায় না; microphone button আপাতত interface state দেখায়।

## Android APK cloud build

1. ফোনের browser থেকে https://expo.dev এ account তৈরি/সাইন ইন করুন।
2. https://github.com এ নতুন repository তৈরি করে এই project-এর files upload করুন।
3. Expo account-এ project configure করুন। `app.json`-এর `extra.eas.projectId`-এ Expo project ID বসান।
4. Expo/EAS build workflow চালিয়ে `preview` profile নির্বাচন করুন। `eas.json`-এ `android.buildType: apk` থাকায় installable APK তৈরি হবে।
5. Build complete হলে Expo build page থেকে APK download করে Android-এ install করুন।

## Important next steps

- Speech-to-text permission + Android speech recognition integration
- Secure backend for Gemini (API key must NOT be placed in the Android app)
- ElevenLabs TTS through backend
- Persistent memory/database
- Google Calendar and YouTube integrations

`Hey Ultron` always-on background listening needs native Android foreground-service work and explicit microphone permission. A normal screen-based prototype cannot listen continuously with the screen off.

## Environment

`.env.example` is a reference only. Do not commit real API keys to GitHub. Put secrets in the backend hosting provider's secret settings.
