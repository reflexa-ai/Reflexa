import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getEmotionById } from '@/constants/emotions';
import colors from '@/constants/colors';
import { Heart, Smile, Frown, AlertCircle, Zap, MinusCircle, Angry } from 'lucide-react-native';

interface EmotionBadgeProps {
  emotionId: string;
  showConfidence?: boolean;
  confidence?: number;
  size?: 'small' | 'medium' | 'large';
}

export default function EmotionBadge({ 
  emotionId, 
  showConfidence = false, 
  confidence = 0,
  size = 'medium' 
}: EmotionBadgeProps) {
  const emotion = getEmotionById(emotionId);
  
  const getIconSize = () => {
    switch (size) {
      case 'small': return 14;
      case 'large': return 22;
      default: return 18;
    }
  };
  
  const renderIcon = () => {
    const iconSize = getIconSize();
    const iconColor = emotion.color;
    
    switch (emotion.icon) {
      case 'heart':
        return <Heart size={iconSize} color={iconColor} />;
      case 'smile':
        return <Smile size={iconSize} color={iconColor} />;
      case 'frown':
        return <Frown size={iconSize} color={iconColor} />;
      case 'alert-circle':
        return <AlertCircle size={iconSize} color={iconColor} />;
      case 'zap':
        return <Zap size={iconSize} color={iconColor} />;
      case 'angry':
        return <Angry size={iconSize} color={iconColor} />;
      case 'minus-circle':
      default:
        return <MinusCircle size={iconSize} color={iconColor} />;
    }
  };
  
  const containerStyle = [
    styles.container,
    { backgroundColor: `${emotion.color}20` },
    size === 'small' && styles.containerSmall,
    size === 'large' && styles.containerLarge
  ];
  
  const textStyle = [
    styles.text,
    { color: emotion.color },
    size === 'small' && styles.textSmall,
    size === 'large' && styles.textLarge
  ];
  
  return (
    <View style={containerStyle}>
      {renderIcon()}
      <Text style={textStyle}>{emotion.name}</Text>
      {showConfidence && confidence > 0 && (
        <Text style={[textStyle, styles.confidence]}>{confidence}%</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  containerSmall: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  containerLarge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  textSmall: {
    fontSize: 12,
  },
  textLarge: {
    fontSize: 16,
  },
  confidence: {
    opacity: 0.8,
    marginLeft: 2,
  },
});