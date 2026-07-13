import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/lib/theme";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "ghost" | "danger";
  disabled?: boolean;
};

export function BenchButton({
  label,
  onPress,
  variant = "primary",
  disabled,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "ghost" && styles.ghost,
        variant === "danger" && styles.danger,
        pressed && { opacity: 0.85 },
        disabled && { opacity: 0.4 },
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === "ghost" && { color: theme.text },
          variant === "danger" && { color: "#fff" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: theme.copper,
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: theme.border,
  },
  danger: {
    backgroundColor: theme.danger,
  },
  label: {
    color: "#1a120a",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
