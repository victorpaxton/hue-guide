import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { PassportPaper, passportType } from "@/components/PassportPaper";
import { getStopPhoto } from "@/constants/images";
import { allStories } from "@/lib/content";
import { PrimaryButton } from "@/components/PrimaryButton";
import { s, type StringKey } from "@/constants/strings";
import { AccountAvatar } from "@/components/AccountAvatar";
import { preparePhoto } from "@/lib/preparePhoto";
import { signOut } from "@/store/accountStore";
import { changeBook } from "@/store/learning";
import { colors, fontFamily, radius, shadow } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

interface SegmentedProps<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/**
 * A segmented control rather than a pair of buttons.
 *
 * Two full-width solid buttons side by side read as two separate actions; a
 * segment with a sliding selection reads as one setting with two states, which
 * is what these actually are. Local to this screen because it is the only place
 * a setting is chosen.
 */
function Segmented<T extends string>({ value, options, onChange }: SegmentedProps<T>) {
  return (
    <View style={styles.segment}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <TouchableOpacity
            key={option.value}
            activeOpacity={0.85}
            onPress={() => onChange(option.value)}
            style={[styles.segmentItem, active && styles.segmentItemActive, active && shadow.card]}
          >
            <Text style={[styles.segmentLabel, active && styles.segmentLabelActive]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function SettingsScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const locationMode = useAppStore((state) => state.locationMode);
  const setLocationMode = useAppStore((state) => state.setLocationMode);
  const book = useAppStore();
  const stamps = allStories
    .filter((stop) => book.stamps[stop.id])
    .sort((a, b) => book.stamps[b.id].earnedAt.localeCompare(book.stamps[a.id].earnedAt));
  const [draftName, setName] = useState<string>();
  const nickname = draftName ?? book.nickname;
  const picker = useRef<HTMLInputElement>(null);
  const [portrait, setPortrait] = useState<string | null>();
  const hasPhoto = portrait === undefined ? !!book.avatarId : !!portrait;
  const [note, setNote] = useState<StringKey>();
  const [busy, setBusy] = useState(false);
  const choose = async (file: File) => {
    setBusy(true);
    setNote(undefined);
    try {
      setPortrait(await preparePhoto(file, 120000, 384));
    } catch {
      setNote("activityInvalid");
    } finally {
      setBusy(false);
    }
  };
  const update = async (action: "logout" | "profile" | "reset") => {
    if (busy) return;
    setBusy(true);
    try {
      if (action === "logout") {
        await signOut();
        window.location.replace("/");
      } else {
        await changeBook(action, action === "profile" ? { nickname, portrait } : {});
        if (action === "profile") {
          setName(undefined);
          setPortrait(undefined);
          setNote("profileSaved");
        }
      }
    } catch {
      setNote(action === "logout" ? "signoutFailed" : "accountUnavailable");
    } finally {
      setBusy(false);
    }
  };
  const resetProgress = () => void update("reset");

  // Every stamp and passport photo, gone on one tap, with no way back.
  const confirmReset = () => {
    // Alert.alert with buttons is a no-op on web, so use the browser's own confirm there.
    if (Platform.OS === "web") {
      if (window.confirm(`${s("resetProgress", lang)}\n\n${s("resetWarning", lang)}`)) {
        resetProgress();
      }
      return;
    }
    Alert.alert(s("resetProgress", lang), s("resetWarning", lang), [
      { text: s("cancel", lang), style: "cancel" },
      { text: s("resetProgress", lang), style: "destructive", onPress: resetProgress },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <PassportPaper
        title={nickname.trim() || s("accountStats", lang)}
        portrait={
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={s(hasPhoto ? "replaceAvatar" : "chooseAvatar", lang)}
            onPress={() => picker.current?.click()}
            disabled={busy}
            style={styles.portrait}
          >
            <AccountAvatar size={72} preview={portrait} />
            <View style={styles.camera}>
              <Ionicons name="camera" size={16} color={colors.neutral.background} />
            </View>
          </TouchableOpacity>
        }
      >
        {Platform.OS === "web" && (
          <input
            type="file"
            hidden
            ref={picker}
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (file && !busy) void choose(file);
            }}
          />
        )}
        <View>
          <Text className="caption">{s("nickname", lang)}</Text>
          <TextInput
            maxLength={32}
            style={passportType.field}
            value={nickname}
            onChangeText={(value) => {
              setName(value);
              setNote(undefined);
            }}
            editable={!busy}
            accessibilityLabel={s("nickname", lang)}
          />
        </View>
        {hasPhoto && (
          <TouchableOpacity
            accessibilityRole="button"
            disabled={busy}
            onPress={() => {
              setPortrait(null);
              setNote(undefined);
            }}
            style={{ minHeight: 44, alignSelf: "flex-end", justifyContent: "center" }}
          >
            <Text className="body-sm text-indigo">{s("removeAvatar", lang)}</Text>
          </TouchableOpacity>
        )}
        <PrimaryButton label={s("saveProfile", lang)} onPress={() => update("profile")} disabled={busy} />
        {note && note !== "signoutFailed" && (
          <Text accessibilityLiveRegion="polite" className="body-sm text-indigo-deep">
            {s(note, lang)}
          </Text>
        )}
      </PassportPaper>
      <View className="gap-3">
        <TouchableOpacity
          accessibilityLabel={s("openStampBook", lang)}
          accessibilityRole="button"
          style={styles.stampBook}
          onPress={() => router.push("/passport")}
        >
          <View className="flex-1">
            <Text className="overline">{s("heritagePassport", lang)}</Text>
            <Text style={passportType.title}>
              {stamps.length} / {allStories.length}
            </Text>
          </View>
          {stamps.slice(0, 3).map((stop) => (
            <Image key={stop.id} source={getStopPhoto(stop.id)} style={styles.stamp} />
          ))}
          <Ionicons name="chevron-forward" size={18} color={colors.primary.indigo} />
        </TouchableOpacity>
        {(
          [
            ["exploredCount", book.explored.length],
            ["visitCount", book.visited.length],
            ["attemptCount", book.attempts],
          ] as const
        ).map(([label, count]) => (
          <View key={label} className="flex-row justify-between">
            <Text className="body-sm">{s(label, lang)}</Text>
            <Text className="h4">{count}</Text>
          </View>
        ))}
        {(book.syncError || book.syncing) && (
          <Text className="caption text-indigo-deep">
            {s(book.syncError ? "replaySync" : "syncing", lang)}
          </Text>
        )}
      </View>
      <TouchableOpacity
        accessibilityRole="button"
        style={styles.logout}
        onPress={() => update("logout")}
        disabled={busy}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.primary.indigo} />
        <Text className="h4 text-indigo">{s("logout", lang)}</Text>
      </TouchableOpacity>
      {note === "signoutFailed" && (
        <Text accessibilityLiveRegion="polite" className="body-sm text-indigo-deep">
          {s(note, lang)}
        </Text>
      )}

      <View className="gap-3">
        <Text className="overline">{s("language", lang)}</Text>
        <Segmented
          value={lang}
          onChange={setLang}
          options={[
            { value: "vi", label: "Tiếng Việt" },
            { value: "en", label: "English" },
          ]}
        />
      </View>

      <View className="gap-3">
        <Text className="overline">{s("locationSource", lang)}</Text>
        <Segmented
          value={locationMode}
          onChange={setLocationMode}
          options={[
            { value: "real", label: s("realGps", lang) },
            { value: "sofa", label: s("sofaMode", lang) },
          ]}
        />
        <View style={styles.hint}>
          <Ionicons name="information-circle-outline" size={13} color={colors.primary.indigo} />
          <Text className="caption flex-1">{s("sofaModeHint", lang)}</Text>
        </View>
      </View>

      <View style={styles.divider} />
      <TouchableOpacity activeOpacity={0.85} onPress={confirmReset} style={styles.danger}>
        <Ionicons name="trash-outline" size={14} color={colors.semantic.error} />
        <Text style={styles.dangerLabel}>{s("resetProgress", lang)}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  portrait: {
    borderWidth: 1,
    borderColor: colors.primary.indigo,
    borderRadius: 42,
    padding: 3,
    backgroundColor: colors.neutral.surface,
  },
  camera: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary.indigo,
    alignItems: "center",
    justifyContent: "center",
    borderColor: colors.neutral.background,
    borderWidth: 2,
  },
  stampBook: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: colors.map.stoneEdge,
    paddingBottom: 12,
    gap: 6,
  },
  stamp: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: colors.neutral.surface,
    marginLeft: -12,
  },
  logout: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, minHeight: 44 },
  content: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 560,
    padding: 16,
    gap: 26,
    paddingBottom: 40,
  },
  segment: {
    flexDirection: "row",
    gap: 4,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.panel,
    padding: 4,
  },
  segmentItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: radius.control,
  },
  segmentItemActive: {
    backgroundColor: colors.neutral.card,
  },
  segmentLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.neutral.textSecondary,
  },
  segmentLabelActive: {
    fontFamily: fontFamily.semiBold,
    color: colors.primary.indigo,
  },
  hint: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.control,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.neutral.border,
  },
  danger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,

    paddingVertical: 15,
  },
  dangerLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
    color: colors.neutral.textSecondary,
  },
});
