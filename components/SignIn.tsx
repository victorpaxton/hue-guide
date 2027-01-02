import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { PassportPaper, passportType } from "@/components/PassportPaper";
import { PrimaryButton } from "@/components/PrimaryButton";
import { s, type StringKey } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { ApiError } from "@/lib/accountApi";
import { signIn, useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";

type Step = "login" | "register" | "verify";
export function SignIn() {
  const lang = useAppStore((state) => state.lang);
  const google = useAccount((state) => state.google);
  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<StringKey>();
  const code = step === "verify";
  const needsPassword = !code;
  const choice = step === "login" || step === "register";
  function switchStep(next: Step, message?: StringKey) {
    setStep(next);
    setNote(message);
    setPassword("");
    setOtp("");
  }
  async function submit(action: Step | "resend" | "google") {
    if (busy) return;
    setBusy(true);
    setNote(undefined);
    try {
      const result = await signIn({
        action,
        email: email.trim(),
        password: needsPassword ? password : undefined,
        otp: code ? otp.trim() : undefined,
      });
      if (result.verify || result.sent) switchStep("verify", "codeSent");
      if (result.verified) switchStep("login", "loginReady");
    } catch (error) {
      setNote(
        error instanceof ApiError && error.message === "verify"
          ? "codeSent"
          : error instanceof ApiError && error.status === 429
            ? "tryLater"
            : error instanceof ApiError && error.status < 500 && error.message !== "unavailable"
              ? "loginInvalid"
              : "accountUnavailable",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <View className="flex-1 bg-background">
      <Image
        source={require("@/assets/images/atlas/home-ngo-mon.jpg")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition={{ left: "24%", top: "10%" }}
      />
      <SafeAreaView style={styles.scrim}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <ScrollView
            contentContainerStyle={styles.wrap}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View nativeID="passport-sign-in" style={styles.column}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s("backToExplore", lang)}
                style={styles.back}
                onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
                disabled={busy}
              >
                <Ionicons name="arrow-back" color={colors.neutral.onDark} size={22} />
                <Text className="body-sm" style={{ color: colors.neutral.onDark }}>
                  {s("backToExplore", lang)}
                </Text>
              </Pressable>
              <Animated.View key={step} entering={FadeInDown.duration(180)}>
                <PassportPaper title={s(step, lang)}>
                  <Text className="body-sm text-text-secondary">
                    {s(code ? "codeHint" : step === "register" ? "registerHint" : "accountHint", lang)}
                  </Text>
                  <View>
                    <Text className="caption">Email</Text>
                    <TextInput
                      style={passportType.field}
                      accessibilityLabel="Email"
                      value={email}
                      onChangeText={setEmail}
                      autoComplete="email"
                      keyboardType="email-address"
                      autoCorrect={false}
                      autoCapitalize="none"
                      editable={!busy && !code}
                    />
                  </View>
                  {code && (
                    <View>
                      <Text className="caption">{s("verifyCode", lang)}</Text>
                      <TextInput
                        style={passportType.field}
                        accessibilityLabel={s("verifyCode", lang)}
                        value={otp}
                        onChangeText={setOtp}
                        autoComplete="one-time-code"
                        keyboardType="number-pad"
                        editable={!busy}
                      />
                    </View>
                  )}
                  {needsPassword && (
                    <View>
                      <Text className="caption">
                        {s(step === "login" ? "password" : "newPassword", lang)}
                      </Text>
                      <TextInput
                        style={passportType.field}
                        accessibilityLabel={s("password", lang)}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoComplete={step === "login" ? "current-password" : "new-password"}
                        editable={!busy}
                        onSubmitEditing={() => submit(step)}
                      />
                    </View>
                  )}
                  {note && (
                    <Text accessibilityLiveRegion="polite" className="body-sm text-indigo-deep">
                      {s(note, lang)}
                    </Text>
                  )}
                  <PrimaryButton
                    label={s(busy ? "pleaseWait" : step, lang)}
                    onPress={() => submit(step)}
                    disabled={
                      busy || !email.trim() || (code && !otp.trim()) || (needsPassword && password.length < 8)
                    }
                  />
                  {choice && google && (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={s("googleLogin", lang)}
                      style={styles.google}
                      onPress={() => submit("google")}
                      disabled={busy}
                    >
                      <Ionicons name="logo-google" size={16} color={colors.neutral.textPrimary} />
                      <Text className="body-sm">{s("googleLogin", lang)}</Text>
                    </Pressable>
                  )}
                  {code && (
                    <PrimaryButton
                      label={s("resendCode", lang)}
                      variant="ghost"
                      onPress={() => submit("resend")}
                      disabled={busy}
                    />
                  )}
                  <View style={styles.footer}>
                    {choice && (
                      <Text className="body-sm text-text-secondary">
                        {s(step === "login" ? "newReader" : "returningReader", lang)}
                      </Text>
                    )}
                    <Pressable
                      style={styles.link}
                      accessibilityRole="button"
                      disabled={busy}
                      onPress={() => switchStep(step === "login" ? "register" : "login")}
                    >
                      <Text className="h4 text-indigo">
                        {s(step === "login" ? "register" : "login", lang)}
                      </Text>
                    </Pressable>
                  </View>
                </PassportPaper>
              </Animated.View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: "rgba(30,16,8,0.25)" },
  wrap: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 14 },
  column: { width: "100%", maxWidth: 440, gap: 12 },
  back: {
    alignSelf: "flex-start",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    minHeight: 44,
    paddingHorizontal: 15,
    borderRadius: 24,
    backgroundColor: "rgba(30,16,8,0.65)",
  },
  google: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 44 },
  footer: {
    borderTopWidth: 1,
    borderColor: colors.neutral.border,
    paddingTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  link: { minHeight: 44, justifyContent: "center" },
});
