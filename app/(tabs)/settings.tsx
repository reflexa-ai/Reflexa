import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSettingsStore } from '@/store/settingsStore';
import SettingsItem from '@/components/SettingsItem';
import colors from '@/constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Bell, 
  Vibrate, 
  Gauge, 
  Moon, 
  HelpCircle, 
  Share2, 
  Star, 
  Info
} from 'lucide-react-native';

export default function SettingsScreen() {
  const { 
    reminderEnabled, 
    toggleReminder, 
    hapticFeedback, 
    toggleHapticFeedback,
    showEmotionConfidence,
    toggleEmotionConfidence
  } = useSettingsStore();
  
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>
        
        <View style={styles.upgradeCard}>
          <View style={styles.upgradeIcon}>
            <Star size={24} color={colors.text} />
          </View>
          <View style={styles.upgradeContent}>
            <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
            <Text style={styles.upgradeSubtitle}>
              Unlimited entries, advanced insights, and more!
            </Text>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <View style={styles.settingsGroup}>
            <SettingsItem 
              icon={<Bell size={24} color={colors.primary} />}
              title="Daily Reminder"
              subtitle="Get reminded to journal daily"
              showToggle
              toggleValue={reminderEnabled}
              onToggleChange={toggleReminder}
            />
            
            <SettingsItem 
              icon={<Vibrate size={24} color={colors.primary} />}
              title="Haptic Feedback"
              subtitle="Vibration feedback when interacting"
              showToggle
              toggleValue={hapticFeedback}
              onToggleChange={toggleHapticFeedback}
            />
            
            <SettingsItem 
              icon={<Gauge size={24} color={colors.primary} />}
              title="Show Confidence"
              subtitle="Display emotion detection confidence"
              showToggle
              toggleValue={showEmotionConfidence}
              onToggleChange={toggleEmotionConfidence}
            />
            
            <SettingsItem 
              icon={<Moon size={24} color={colors.primary} />}
              title="Dark Mode"
              subtitle="Always enabled"
              showChevron={false}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          
          <View style={styles.settingsGroup}>
            <SettingsItem 
              icon={<HelpCircle size={24} color={colors.primary} />}
              title="Help & Support"
              onPress={() => {}}
            />
            
            <SettingsItem 
              icon={<Share2 size={24} color={colors.primary} />}
              title="Share with Friends"
              onPress={() => {}}
            />
            
            <SettingsItem 
              icon={<Info size={24} color={colors.primary} />}
              title="About Reflexa"
              subtitle="Version 0.0.1"
              onPress={() => {}}
            />
          </View>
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
  header: {
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  upgradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '20',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  upgradeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  upgradeSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  settingsGroup: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
  },
});