import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator,
  ScrollView,
  Pressable
} from 'react-native';
import { useRouter } from 'expo-router';
import { useJournalStore } from '@/store/journalStore';
import { useSettingsStore } from '@/store/settingsStore';
import { analyzeEmotion } from '@/services/emotionAnalysis';
import EmotionBadge from '@/components/EmotionBadge';
import EmotionPicker from '@/components/EmotionPicker';
import Button from '@/components/Button';
import colors from '@/constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatDate } from '@/utils/dateUtils';
import * as Haptics from 'expo-haptics';
import { ChevronDown, ChevronUp } from 'lucide-react-native';

export default function NewEntryScreen() {
  const router = useRouter();
  const addEntry = useJournalStore(state => state.addEntry);
  const showEmotionConfidence = useSettingsStore(state => state.showEmotionConfidence);
  const hapticFeedback = useSettingsStore(state => state.hapticFeedback);
  
  const [content, setContent] = useState('');
  const [emotion, setEmotion] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showEmotionPicker, setShowEmotionPicker] = useState(false);
  
  const handleContentChange = (text: string) => {
    setContent(text);
    if (isAnalyzed) {
      setIsAnalyzed(false);
      setEmotion('');
      setConfidence(0);
    }
  };
  
  const handleAnalyze = async () => {
    if (content.trim().length < 5) return;
    
    setIsAnalyzing(true);
    
    try {
      const result = await analyzeEmotion(content);
      setEmotion(result.emotion);
      setConfidence(result.confidence);
      setIsAnalyzed(true);
      
      if (hapticFeedback && Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      // Set a fallback emotion
      setEmotion('neutral');
      setConfidence(60);
      setIsAnalyzed(true);
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const handleSave = () => {
    if (content.trim().length === 0 || !emotion) return;
    
    setIsSaving(true);
    
    const newEntry = {
      id: Date.now().toString(),
      content: content.trim(),
      date: new Date().toISOString(),
      emotion,
      confidence,
    };
    
    addEntry(newEntry);
    
    if (hapticFeedback && Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    setTimeout(() => {
      router.back();
    }, 300);
  };
  
  const handleCancel = () => {
    router.back();
  };
  
  const toggleEmotionPicker = () => {
    setShowEmotionPicker(!showEmotionPicker);
    
    if (hapticFeedback && Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.date}>{formatDate(new Date())}</Text>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="How are you feeling today?"
              placeholderTextColor={colors.textSecondary}
              multiline
              value={content}
              onChangeText={handleContentChange}
              autoFocus
            />
          </View>
          
          {isAnalyzing && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>Analyzing your emotions...</Text>
            </View>
          )}
          
          {isAnalyzed && emotion && (
            <View style={styles.emotionContainer}>
              <View style={styles.emotionHeaderContainer}>
                <Text style={styles.emotionTitle}>Detected Emotion:</Text>
                <Pressable 
                  style={styles.toggleButton}
                  onPress={toggleEmotionPicker}
                >
                  {showEmotionPicker ? 
                    <ChevronUp size={20} color={colors.primary} /> : 
                    <ChevronDown size={20} color={colors.primary} />
                  }
                </Pressable>
              </View>
              
              <View style={styles.emotionBadgeContainer}>
                <EmotionBadge 
                  emotionId={emotion} 
                  showConfidence={showEmotionConfidence} 
                  confidence={confidence}
                  size="large"
                />
              </View>
              
              <View style={styles.confidenceContainer}>
                <Text style={styles.confidenceTitle}>AI Confidence:</Text>
                <View style={styles.confidenceMeter}>
                  <View 
                    style={[
                      styles.confidenceFill, 
                      { width: `${confidence}%` },
                      confidence > 80 ? styles.highConfidence :
                      confidence > 60 ? styles.mediumConfidence :
                      styles.lowConfidence
                    ]} 
                  />
                </View>
                <Text style={styles.confidenceValue}>{confidence}%</Text>
              </View>
              
              {showEmotionPicker && (
                <EmotionPicker 
                  selectedEmotion={emotion}
                  onSelectEmotion={setEmotion}
                  title="Not accurate? Select the correct emotion:"
                />
              )}
            </View>
          )}
        </ScrollView>
        
        <View style={styles.buttonContainer}>
          {!isAnalyzed ? (
            <Button
              title="Analyze Emotions"
              onPress={handleAnalyze}
              isLoading={isAnalyzing}
              disabled={content.trim().length < 5 || isAnalyzing}
              style={styles.button}
            />
          ) : (
            <Button
              title="Save Entry"
              onPress={handleSave}
              isLoading={isSaving}
              disabled={isSaving}
              style={styles.button}
            />
          )}
          
          <Button
            title="Cancel"
            variant="ghost"
            onPress={handleCancel}
            style={styles.cancelButton}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    flexGrow: 1,
  },
  date: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  inputContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    minHeight: 200,
    marginBottom: 24,
  },
  input: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    textAlignVertical: 'top',
    height: '100%',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
  },
  emotionContainer: {
    marginTop: 8,
    marginBottom: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
  },
  emotionHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  emotionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  toggleButton: {
    padding: 4,
  },
  emotionBadgeContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  confidenceContainer: {
    marginVertical: 16,
  },
  confidenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
  },
  confidenceMeter: {
    height: 12,
    backgroundColor: colors.cardDark,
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
    marginBottom: 12,
  },
  cancelButton: {
    marginBottom: 8,
  },
});