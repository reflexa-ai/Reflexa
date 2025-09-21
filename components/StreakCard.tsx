import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '@/constants/colors';
import { Flame } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
  totalEntries: number;
}

export default function StreakCard({ 
  currentStreak, 
  longestStreak, 
  totalEntries 
}: StreakCardProps) {
  return (
    <LinearGradient
      colors={['#7b68ee20', '#6a5acd40']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.header}>
        <Flame size={24} color="#a78bfa" />
        <View>
          <Text style={styles.title}>Build a Healthy Habit</Text>
          <Text style={styles.subtitle}>Journal daily to track your emotions</Text>
        </View>
        <View style={styles.newBadge}>
          <Text style={styles.newText}>NEW</Text>
        </View>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{currentStreak}</Text>
          <Text style={styles.statLabel}>CURRENT{"\n"}STREAK</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{longestStreak}</Text>
          <Text style={styles.statLabel}>LONGEST{"\n"}STREAK</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalEntries}</Text>
          <Text style={styles.statLabel}>TOTAL{"\n"}ENTRIES</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  newBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  newText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});