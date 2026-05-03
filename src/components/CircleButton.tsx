import { PropsWithChildren } from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';

type CircleButtonProps = PropsWithChildren<{
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}>;

export const CircleButton = ({ onPress, style, children }: CircleButtonProps) => {
  return (
    <Pressable style={[styles.button, style]} onPress={onPress}>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: Spacing.circleButtonSize,
    height: Spacing.circleButtonSize,
    borderRadius: Spacing.circleButtonSize / 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
