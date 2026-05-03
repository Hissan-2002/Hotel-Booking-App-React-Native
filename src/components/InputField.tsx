import { ReactNode } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = TextInputProps & {
  icon?: ReactNode;
};

export const InputField = ({ icon, style, ...props }: Props) => {
  return (
    <View style={styles.wrap}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <TextInput placeholderTextColor={theme.textHint} style={[styles.input, style, { outlineStyle: 'none' } as any]} {...props} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: theme.bgWhite,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, color: theme.textPrimary, fontSize: 14 },
});
