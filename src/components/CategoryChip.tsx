import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';

type CategoryChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export const CategoryChip = ({ label, active = false, onPress }: CategoryChipProps) => {
  return (
    <Pressable style={[styles.chip, active ? styles.active : styles.inactive]} onPress={onPress}>
      <Text style={[styles.label, active ? styles.activeText : styles.inactiveText]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Spacing.buttonRadius,
    marginRight: 10,
  },
  active: {
    backgroundColor: Colors.primary,
  },
  inactive: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  activeText: {
    color: Colors.white,
  },
  inactiveText: {
    color: Colors.primary,
  },
});
