import React from 'react';
import { TouchableOpacity, Text, View, ViewStyle } from 'react-native';

interface ButtonProps {
  title?: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
  className?: string;
  style?: ViewStyle;
  testID?: string;
}

export default function Button({
  title = 'Button',
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  className = '',
  style,
  testID,
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-pink-600';
      case 'secondary':
        return 'bg-gray-900';
      case 'outline':
        return 'bg-white border border-gray-300';
      default:
        return 'bg-pink-600';
    }
  };

  const getTextStyles = () => {
    switch (variant) {
      case 'primary':
      case 'secondary':
        return 'text-white';
      case 'outline':
        return 'text-gray-900';
      default:
        return 'text-white';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'px-4 py-2 rounded-lg';
      case 'medium':
        return 'px-6 py-3 rounded-xl';
      case 'large':
        return 'px-8 py-4 rounded-xl';
      default:
        return 'px-6 py-3 rounded-xl';
    }
  };

  const getTextSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'text-sm';
      case 'medium':
        return 'text-base';
      case 'large':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  return (
    <TouchableOpacity
      className={`${getVariantStyles()} ${getSizeStyles()} ${
        disabled || loading ? 'opacity-50' : ''
      } ${fullWidth ? 'w-full' : ''} flex-row items-center justify-center ${className}`}
      style={style}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      testID={testID}
    >
      {loading ? (
        <Text className={`${getTextStyles()} ${getTextSizeStyles()} font-semibold`}>
          Loading...
        </Text>
      ) : (
        <>
          {icon && iconPosition === 'left' && <View className="mr-2">{icon}</View>}
          <Text className={`${getTextStyles()} ${getTextSizeStyles()} font-semibold`}>
            {title}
          </Text>
          {icon && iconPosition === 'right' && <View className="ml-2">{icon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
}
