import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useJournalStore } from '@/store/journalStore';
import EmotionChart from '@/components/EmotionChart';
import StreakCard from '@/components/StreakCard';
import colors from '@/constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function InsightsScreen() {
  // Use the cached values from the store instead of calling functions
  const { weeklyEmotions, monthlyEmotions, currentStreak, longestStreak, entries } = useJournalStore();
  const totalEntries = entries.length;
  
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Insights</Text>
        </View>
        
        <StreakCard 
          currentStreak={currentStreak}
          longestStreak={longestStreak}
          totalEntries={totalEntries}
        />
        
        <View style={styles.section}>
          <EmotionChart 
            data={weeklyEmotions.counts} 
            title="This Week's Emotions" 
          />
          
          {monthlyEmotions.length > 0 && (
            <EmotionChart 
              data={monthlyEmotions[0].counts} 
              title="This Month's Emotions" 
            />
          )}
          
          {totalEntries === 0 && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No insights yet</Text>
              <Text style={styles.emptyText}>
                Start journaling to track your emotions and gain insights into your mental well-being.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});