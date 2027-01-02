import { Ionicons } from "@expo/vector-icons";
import { type ReactNode, useEffect, useRef } from "react";
import { Pressable } from "react-native";

import { colors } from "@/constants/theme";

interface ActivityIconProps {
  name: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export function ActivityIcon({ name, label, onPress, disabled }: ActivityIconProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: disabled ? 0.35 : pressed ? 0.6 : 1 })}
      className="items-center justify-center size-11"
    >
      <Ionicons name={name} size={20} color={colors.primary.indigo} />
    </Pressable>
  );
}

interface ActivitySheetProps {
  label: string;
  close: () => void;
  children: ReactNode;
  full?: boolean;
}
// Native web dialogs trap focus, support Escape and restore focus to the list.
export function ActivitySheet({ label, close, children, full }: ActivitySheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      style={{
        background: colors.neutral.background,
        border: 0,
        padding: 0,
        width: "100%",
        height: "100%",
        maxWidth: "100%",
        maxHeight: "100%",
        overscrollBehavior: "contain",
      }}
    >
      <div
        style={
          full
            ? { paddingTop: "env(safe-area-inset-top)" }
            : { maxWidth: 700, margin: "0 auto", padding: "env(safe-area-inset-top) 20px 48px" }
        }
      >
        {children}
      </div>
    </dialog>
  );
}
