import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useJournalStore } from '@/store/journalStore';
import { useSettingsStore } from '@/store/settingsStore';
import EmotionBadge from '@/components/EmotionBadge';
import EmotionPicker from '@/components/EmotionPicker';
import Button from '@/components/Button';
import colors from '@/constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatDate, formatTime } from '@/utils/dateUtils';
import { Trash2, Edit2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export default function EntryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  
  const entry = useJournalStore(state => state.getEntryById(id));
  const updateEntry = useJournalStore(state => state.updateEntry);
  const deleteEntry = useJournalStore(state => state.deleteEntry);
  const correctEmotion = useJournalStore(state => state.correctEmotion);
  
  const showEmotionConfidence = useSettingsStore(state => state.showEmotionConfidence);
  const hapticFeedback = useSettingsStore(state => state.hapticFeedback);
  
  const [selectedEmotion, setSelectedEmotion] = useState(
    entry?.userCorrectedEmotion || entry?.emotion || ''
  );
  const [isEditingEmotion, setIsEditingEmotion] = useState(false);
  
  if (!entry) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Entry not found</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }
  
  const handleCorrectEmotion = () => {
    if (selectedEmotion !== entry.emotion) {
      correctEmotion(entry.id, selectedEmotion);
      
      if (hapticFeedback && Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      
      setIsEditingEmotion(false);
    }
  };
  
  const handleDelete = () => {
    deleteEntry(entry.id);

    if (hapticFeedback && Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }

    router.back();
  };
  
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.date}>{formatDate(entry.date)}</Text>
          <Text style={styles.time}>{formatTime(entry.date)}</Text>
        </View>
        
        <View style={styles.contentContainer}>
          <Text style={styles.content}>{entry.content}</Text>
        </View>
        
        <View style={styles.emotionContainer}>
          <View style={styles.emotionHeader}>
            <Text style={styles.emotionTitle}>Detected Emotion:</Text>
            <View style={styles.emotionBadgeContainer}>
              <EmotionBadge 
                emotionId={entry.emotion} 
                showConfidence={showEmotionConfidence} 
                confidence={entry.confidence}
                size="medium"
              />
              <Pressable 
                style={styles.editButton}
                onPress={() => setIsEditingEmotion(!isEditingEmotion)}
              >
                <Edit2 size={18} color={colors.primary} />
              </Pressable>
            </View>
          </View>
          
          {entry.userCorrectedEmotion && (
            <View style={styles.correctedContainer}>
              <Text style={styles.correctedTitle}>Corrected Emotion:</Text>
              <EmotionBadge 
                emotionId={entry.userCorrectedEmotion} 
                size="medium"
              />
            </View>
          )}
          
          {isEditingEmotion && (
            <View style={styles.editEmotionContainer}>
              <EmotionPicker 
                selectedEmotion={selectedEmotion}
                onSelectEmotion={setSelectedEmotion}
                title="Select the correct emotion"
              />
              
              <Button
                title="Update Emotion"
                onPress={handleCorrectEmotion}
                disabled={selectedEmotion === entry.userCorrectedEmotion || 
                         (selectedEmotion === entry.emotion && !entry.userCorrectedEmotion)}
                style={styles.updateButton}
              />
            </View>
          )}
          
          <View style={styles.confidenceContainer}>
            <Text style={styles.confidenceTitle}>AI Confidence:</Text>
            <View style={styles.confidenceMeter}>
              <View 
                style={[
                  styles.confidenceFill, 
                  { width: `${entry.confidence}%` },
                  entry.confidence > 80 ? styles.highConfidence :
                  entry.confidence > 60 ? styles.mediumConfidence :
                  styles.lowConfidence
                ]} 
              />
            </View>
            <Text style={styles.confidenceValue}>{entry.confidence}%</Text>
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <Button
          title={isEditingEmotion ? "Cancel Editing" : "Edit Emotion"}
          onPress={() => setIsEditingEmotion(!isEditingEmotion)}
          variant={isEditingEmotion ? "outline" : "primary"}
          style={styles.button}
        />
        
        <Pressable 
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Trash2 size={20} color={colors.error} />
          <Text style={styles.deleteText}>Delete Entry</Text>
        </Pressable>
      </View>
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
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  date: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  time: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  contentContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  content: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  emotionContainer: {
    marginBottom: 24,
  },
  emotionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  emotionBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  emotionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  correctedContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  correctedTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  editButton: {
    padding: 4,
  },
  editEmotionContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  updateButton: {
    marginTop: 16,
  },
  confidenceContainer: {
    marginTop: 24,
  },
  confidenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
  },
  confidenceMeter: {
    height: 12,
    backgroundColor: colors.card,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 6,
  },
  highConfidence: {
    backgroundColor: '#4ade80', // green
  },
  mediumConfidence: {
    backgroundColor: '#fbbf24', // yellow
  },
  lowConfidence: {
    backgroundColor: '#f87171', // red
  },
  confidenceValue: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: colors.background,
  },
  button: {
    marginBottom: 16,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  deleteText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '500',
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  notFoundText: {
    fontSize: 18,
    color: colors.textSecondary,
    marginBottom: 16,
  },
});