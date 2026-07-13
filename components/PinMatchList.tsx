import { StyleSheet, Text, View } from "react-native";
import { WIRE_COLORS, type PinAssignment } from "@/lib/types";
import { theme } from "@/lib/theme";
import { ColorPicker } from "./ColorPicker";

type Props = {
  assignments: PinAssignment[];
  editable?: boolean;
  onChangeColor?: (pinId: string, colorId: PinAssignment["wireColorId"]) => void;
};

export function PinMatchList({ assignments, editable, onChangeColor }: Props) {
  return (
    <View style={styles.list}>
      {assignments.map((a) => {
        const color = WIRE_COLORS[a.wireColorId];
        return (
          <View key={a.pinId} style={styles.row}>
            <View style={styles.left}>
              <Text style={styles.pin}>{a.pinLabel}</Text>
              <Text style={styles.fn}>{a.function}</Text>
              {a.wireNote ? (
                <Text style={styles.note}>{a.wireNote}</Text>
              ) : null}
            </View>
            <View style={styles.right}>
              <View style={[styles.chip, { backgroundColor: color.hex }]}>
                <Text style={[styles.chipText, { color: color.text }]}>
                  {color.label}
                </Text>
              </View>
              {editable && onChangeColor ? (
                <View style={styles.picker}>
                  <ColorPicker
                    value={a.wireColorId}
                    onChange={(id) => onChangeColor(a.pinId, id)}
                  />
                </View>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  row: {
    backgroundColor: theme.bgCard,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
    gap: 12,
  },
  left: { gap: 4 },
  pin: {
    color: theme.accent,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  fn: { color: theme.text, fontSize: 16, fontWeight: "600" },
  note: { color: theme.textMuted, fontSize: 13 },
  right: { gap: 10 },
  chip: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  chipText: { fontWeight: "700", fontSize: 13 },
  picker: { marginTop: 4 },
});
