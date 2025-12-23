import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Switch, Modal, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/components/ThemeContext';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTranslation } from 'react-i18next';
import Constants from 'expo-constants';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'jp', label: '日本語' },
];

export default function ProfileScreen() {
  const { theme, colors, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setModalVisible(false);
  };

  const currentLanguageLabel = LANGUAGES.find(l => l.code === i18n.language)?.label || 'English';
  const version = Constants.expoConfig?.version || '1.0.0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* User Profile Header */}
        <View style={styles.headerProfile}>
             <Image 
                source={{ uri: 'https://i.pinimg.com/736x/0d/64/98/0d64989794b1a4c9d89bf5c0d8db374b.jpg' }} 
                style={styles.avatar} 
             />
             <Text style={[styles.userName, { color: colors.text }]}>Otaku User</Text>
             <Text style={[styles.userHandle, { color: colors.text }]}>@otakux_fan</Text>
             
             <TouchableOpacity style={[styles.editButton, { borderColor: colors.text }]}>
                 <FontAwesome name="pencil" size={14} color={colors.text} />
                 <Text style={[styles.editButtonText, { color: colors.text }]}>Manage Profile</Text>
             </TouchableOpacity>
        </View>

        {/* Settings Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{t('settings')}</Text>
            
            {/* Dark Mode */}
            <View style={[styles.row, { borderBottomColor: colors.border }]}>
            <View style={styles.rowLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#5c5c5c' }]}>
                    <FontAwesome name="moon-o" size={16} color="#fff" />
                </View>
                <Text style={[styles.label, { color: colors.text }]}>{t('darkMode')}</Text>
            </View>
            <Switch 
                value={theme === 'dark'} 
                onValueChange={toggleTheme}
                trackColor={{ false: '#767577', true: colors.tint }}
                thumbColor={'#fff'}
            />
            </View>

            {/* Language */}
            <Pressable style={styles.row} onPress={() => setModalVisible(true)}>
                <View style={styles.rowLeft}>
                    <View style={[styles.iconContainer, { backgroundColor: '#007AFF' }]}>
                        <FontAwesome name="language" size={16} color="#fff" />
                    </View>
                    <Text style={[styles.label, { color: colors.text }]}>{t('language')}</Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={{color: colors.text, opacity: 0.6, marginRight: 10}}>{currentLanguageLabel}</Text>
                    <FontAwesome name="angle-right" size={20} color={colors.text} />
                </View>
            </Pressable>
        </View>

        {/* App Info Section */}
        <View style={[styles.section, { backgroundColor: colors.card, marginTop: 20 }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>App Info</Text>
             <View style={styles.row}>
                <View style={styles.rowLeft}>
                     <View style={[styles.iconContainer, { backgroundColor: colors.tint }]}>
                        <FontAwesome name="info" size={16} color="#fff" />
                     </View>
                    <Text style={[styles.label, { color: colors.text }]}>Version</Text>
                </View>
                <Text style={{ color: colors.text, opacity: 0.6 }}>{version}</Text>
             </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={[styles.logoutButton, { borderColor: colors.border }]}>
            <Text style={[styles.logoutText, { color: colors.tint }]}>{t('signOut')}</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Language Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setModalVisible(false)}>
            <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
                <View style={styles.modalHeader}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>{t('changeLanguage')}</Text>
                </View>
                {LANGUAGES.map((lang) => (
                    <TouchableOpacity 
                        key={lang.code} 
                        style={[styles.modalItem, { borderBottomColor: colors.border }]}
                        onPress={() => changeLanguage(lang.code)}
                    >
                        <Text style={[styles.modalItemText, { color: colors.text }]}>{lang.label}</Text>
                        {i18n.language === lang.code && (
                            <FontAwesome name="check" size={16} color={colors.tint} />
                        )}
                    </TouchableOpacity>
                ))}
            </View>
        </TouchableOpacity>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
      paddingBottom: 40,
  },
  headerProfile: {
      alignItems: 'center',
      paddingVertical: 30,
      marginBottom: 10,
  },
  avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 16,
  },
  userName: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 4,
  },
  userHandle: {
      fontSize: 14,
      opacity: 0.6,
      marginBottom: 20,
  },
  editButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderWidth: 1,
      borderRadius: 20,
      gap: 8,
  },
  editButtonText: {
      fontSize: 14,
      fontWeight: '600',
  },
  section: {
    borderRadius: 12,
    marginHorizontal: 16,
    paddingVertical: 4,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.5,
    marginLeft: 16,
    marginBottom: 8,
    marginTop: 12,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  iconContainer: {
      width: 30,
      height: 30,
      borderRadius: 6,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutButton: {
      marginTop: 30,
      marginHorizontal: 16,
      paddingVertical: 16,
      alignItems: 'center',
      borderRadius: 12,
      borderWidth: 1,
      opacity: 0.8,
  },
  logoutText: {
      fontSize: 16,
      fontWeight: 'bold',
  },
  modalOverlay: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 20,
      paddingBottom: 40,
      paddingTop: 10,
  },
  modalHeader: {
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: '#333',
      marginBottom: 10,
  },
  modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
  },
  modalItem: {
      paddingVertical: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: StyleSheet.hairlineWidth,
  },
  modalItemText: {
      fontSize: 16,
  },
});
