import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { formatDayOfWeek, formatDayOfMonth } from '@/utils/dateUtils';
import EmotionBadge from './EmotionBadge';
import colors from '@/constants/colors';
import { JournalEntry } from '@/types/journal';
import { MoreHorizontal } from 'lucide-react-native';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

export default function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const router = useRouter();
  const date = new Date(entry.date);
  
  const handlePress = () => {
    router.push(`/entry/${entry.id}`);
  };
  
  return (
    <Pressable 
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed
      ]}
      onPress={handlePress}
    >
      <View style={styles.dateContainer}>
        <Text style={styles.dayOfWeek}>{formatDayOfWeek(date)}</Text>
        <Text style={styles.dayOfMonth}>{formatDayOfMonth(date)}</Text>
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.content} numberOfLines={2}>
          {entry.content}
        </Text>
        
        <View style={styles.footer}>
          <EmotionBadge 
            emotionId={entry.userCorrectedEmotion || entry.emotion} 
            size="small"
          />
          <Pressable style={styles.moreButton}>
            <MoreHorizontal size={18} color={colors.textSecondary} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.cardDark,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
    backgroundColor: colors.card,
  },
  dateContainer: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    paddingVertical: 12,
  },
  dayOfWeek: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  dayOfMonth: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  contentContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  content: {
    color: colors.text,
    fontSize: 16,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moreButton: {
    padding: 4,
  },
});