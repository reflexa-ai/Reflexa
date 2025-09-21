import React from 'react';
import { 
  Text, 
  StyleSheet, 
  Pressable, 
  ActivityIndicator,
  PressableProps,
  ViewStyle,
  TextStyle
} from 'react-native';
import colors from '@/constants/colors';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/store/settingsStore';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export default function Button({
  title,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
  leftIcon,
  rightIcon,
  onPress,
  ...rest
}: ButtonProps) {
  const hapticFeedback = useSettingsStore(state => state.hapticFeedback);
  
  const handlePress = (e: any) => {
    if (disabled || isLoading) return;
    
    if (hapticFeedback && Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    onPress?.(e);
  };
  
  const getContainerStyle = () => {
    const baseStyle: ViewStyle[] = [styles.container];
    
    // Size
    if (size === 'small') baseStyle.push(styles.containerSmall);
    if (size === 'large') baseStyle.push(styles.containerLarge);
    
    // Variant
    if (variant === 'primary') baseStyle.push(styles.containerPrimary);
    if (variant === 'secondary') baseStyle.push(styles.containerSecondary);
    if (variant === 'outline') baseStyle.push(styles.containerOutline);
    if (variant === 'ghost') baseStyle.push(styles.containerGhost);
    
    // State
    if (disabled) baseStyle.push(styles.containerDisabled);
    
    return baseStyle;
  };
  
  const getTextStyle = () => {
    const baseStyle: TextStyle[] = [styles.text];
    
    // Size
    if (size === 'small') baseStyle.push(styles.textSmall);
    if (size === 'large') baseStyle.push(styles.textLarge);
    
    // Variant
    if (variant === 'primary') baseStyle.push(styles.textPrimary);
    if (variant === 'secondary') baseStyle.push(styles.textSecondary);
    if (variant === 'outline') baseStyle.push(styles.textOutline);
    if (variant === 'ghost') baseStyle.push(styles.textGhost);
    
    // State
    if (disabled) baseStyle.push(styles.textDisabled);
    
    return baseStyle;
  };
  
  return (
    <Pressable
      style={({ pressed }) => [
        ...getContainerStyle(),
        pressed && styles.pressed,
        style
      ]}
      onPress={handlePress}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator 
          color={variant === 'primary' ? colors.text : colors.primary} 
          size="small" 
        />
      ) : (
        <>
          {leftIcon}
          <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
          {rightIcon}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  containerSmall: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  containerLarge: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
  },
  containerPrimary: {
    backgroundColor: colors.primary,
  },
  containerSecondary: {
    backgroundColor: colors.secondary,
  },
  containerOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  containerGhost: {
    backgroundColor: 'transparent',
  },
  containerDisabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  textSmall: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 18,
  },
  textPrimary: {
    color: colors.text,
  },
  textSecondary: {
    color: colors.text,
  },
  textOutline: {
    color: colors.primary,
  },
  textGhost: {
    color: colors.primary,
  },
  textDisabled: {
    color: colors.textSecondary,
  },
});