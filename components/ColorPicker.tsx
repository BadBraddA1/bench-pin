import { Pressable, StyleSheet, Text, View } from "react-native";
import { WIRE_COLORS, type WireColorId } from "@/lib/types";
import { theme } from "@/lib/theme";

type Props = {
  value: WireColorId;
  onChange: (id: WireColorId) => void;
};

const ORDER: WireColorId[] = [
  "black",
  "white",
  "green",
  "green_yellow",
  "red",
  "blue",
  "brown",
  "yellow",
  "orange",
  "gray",
  "bare",
  "shield",
  "custom",
];

export function ColorPicker({ value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {ORDER.map((id) => {
        const c = WIRE_COLORS[id];
        const selected = value === id;
        return (
          <Pressable
            key={id}
            onPress={() => onChange(id)}
            style={[
              styles.swatch,
              { backgroundColor: c.hex },
              selected && styles.selected,
            ]}
            accessibilityLabel={c.label}
          >
            {selected ? (
              <Text style={[styles.check, { color: c.text }]}>✓</Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    borderColor: theme.accent,
    borderWidth: 2,
  },
  check: {
    fontWeight: "800",
    fontSize: 14,
  },
});
