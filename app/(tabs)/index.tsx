import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useJournalStore } from '@/store/journalStore';
import JournalEntryCard from '@/components/JournalEntryCard';
import colors from '@/constants/colors';
import { formatMonth } from '@/utils/dateUtils';
import { Plus, Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/store/settingsStore';

export default function JournalScreen() {
  const router = useRouter();
  const entries = useJournalStore(state => state.entries);
  const hapticFeedback = useSettingsStore(state => state.hapticFeedback);
  const [currentMonth, setCurrentMonth] = useState(formatMonth(new Date()));
  
  // Group entries by month
  const entriesByMonth = entries.reduce((acc, entry) => {
    const month = formatMonth(entry.date);
    if (!acc[month]) {
      acc[month] = [];
    }
    acc[month].push(entry);
    return acc;
  }, {} as Record<string, typeof entries>);
  
  // Sort entries within each month by date (newest first)
  Object.keys(entriesByMonth).forEach(month => {
    entriesByMonth[month].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  });
  
  // Get sorted months (newest first)
  const months = Object.keys(entriesByMonth).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );
  
  const handleNewEntry = () => {
    if (hapticFeedback && Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    router.push('/new-entry');
  };
  
  const renderMonthSection = ({ item: month }: { item: string }) => (
    <View style={styles.monthSection}>
      <Text style={styles.monthTitle}>{month}</Text>
      {entriesByMonth[month].map(entry => (
        <JournalEntryCard key={entry.id} entry={entry} />
      ))}
    </View>
  );
  
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Journal</Text>
        <Pressable style={styles.searchButton}>
          <Search size={24} color={colors.text} />
        </Pressable>
      </View>
      
      {entries.length > 0 ? (
        <FlatList
          data={months}
          renderItem={renderMonthSection}
          keyExtractor={item => item}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No journal entries yet</Text>
          <Text style={styles.emptyText}>
            Start journaling to track your emotions and gain insights into your mental well-being.
          </Text>
        </View>
      )}
      
      <Pressable 
        style={styles.fabButton}
        onPress={handleNewEntry}
      >
        <Plus size={24} color={colors.text} />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100, // Extra space for FAB
  },
  monthSection: {
    marginBottom: 24,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  fabButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});