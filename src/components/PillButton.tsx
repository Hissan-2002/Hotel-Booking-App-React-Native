import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export const PillButton = ({ label, onPress, loading, disabled }: Props) => {
  return (
    <Pressable style={[styles.btn, (loading || disabled) && styles.disabled]} onPress={onPress} disabled={loading || disabled}>
      {loading ? <ActivityIndicator color={theme.bgWhite} /> : <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    height: 56,
    borderRadius: theme.pillRadius,
    backgroundColor: theme.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: theme.bgWhite,
    fontSize: 16,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.6,
  },
});
