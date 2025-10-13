import { MusicUploadCard } from '@/components/shared/upload-card';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Upload types
const UPLOAD_TYPES = [
  {
    id: 'track',
    icon: 'musical-note',
    title: 'Upload Track',
    subtitle: 'Share your original music',
    color: '#D4FF4A',
  },
  {
    id: 'album',
    icon: 'disc',
    title: 'Create Album',
    subtitle: 'Collection of tracks',
    color: '#ff6b9d',
  },
  {
    id: 'podcast',
    icon: 'mic',
    title: 'Upload Podcast',
    subtitle: 'Share your voice',
    color: '#4ecdc4',
  },
  {
    id: 'playlist',
    icon: 'list',
    title: 'Create Playlist',
    subtitle: 'Curate your favorites',
    color: '#45b7d1',
  },
];

// Quick actions
const QUICK_ACTIONS = [
  { id: 'record', icon: 'recording', title: 'Quick Record', color: '#D4FF4A' },
  { id: 'import', icon: 'cloud-download', title: 'Import Files', color: '#ff9ff3' },
  { id: 'collaborate', icon: 'people', title: 'Collaborate', color: '#54a0ff' },
];

export default function AddScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [trackTitle, setTrackTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [description, setDescription] = useState('');
  const [coverArt, setCoverArt] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<string | null>(null);
  const [lrcFile, setLrcFile] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState('track');

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleUpload = () => {
    console.log('Uploading:', {
      trackTitle,
      artistName,
      description,
      coverArt,
      audioFile,
      lrcFile,
    });
    // Handle upload logic here
  };

  const UploadTypeCard = ({ type }: { type: any }) => (
    <Pressable
      style={[styles.uploadTypeCard, selectedType === type.id && styles.uploadTypeCardActive]}
      onPress={() => setSelectedType(type.id)}
    >
      <View style={[styles.uploadTypeIcon, { backgroundColor: type.color }]}>
        <Ionicons name={type.icon as any} size={24} color="#000" />
      </View>
      <View style={styles.uploadTypeContent}>
        <Text style={styles.uploadTypeTitle}>{type.title}</Text>
        <Text style={styles.uploadTypeSubtitle}>{type.subtitle}</Text>
      </View>
      {selectedType === type.id && <Ionicons name="checkmark-circle" size={24} color="#D4FF4A" />}
    </Pressable>
  );

  const QuickActionCard = ({ action }: { action: any }) => (
    <Pressable style={styles.quickActionCard}>
      <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
        <Ionicons name={action.icon as any} size={20} color="#000" />
      </View>
      <Text style={styles.quickActionTitle}>{action.title}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background */}
      <View style={styles.backgroundContainer}>
        <View style={styles.gradient} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Create & Share</Text>
          <Text style={styles.headerSubtitle}>Upload your music to the world</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsRow}>
              {QUICK_ACTIONS.map(action => (
                <QuickActionCard key={action.id} action={action} />
              ))}
            </View>
          </View>

          {/* Upload Type Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What are you uploading?</Text>
            <View style={styles.uploadTypes}>
              {UPLOAD_TYPES.map(type => (
                <UploadTypeCard key={type.id} type={type} />
              ))}
            </View>
          </View>

          {/* Upload Form */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Track Details</Text>

            {/* Cover Art Upload */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Cover Art</Text>
              <MusicUploadCard
                title="Upload Cover Art"
                imageUrl={coverArt}
                onImageChange={setCoverArt}
                placeholder="Add artwork for your track"
                uploadFolder="covers"
                uploadTags={['cover-art', 'music']}
              />
            </View>

            {/* Audio File Upload */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Audio File</Text>
              <Pressable style={styles.audioUploadCard}>
                <View style={styles.audioUploadIcon}>
                  <Ionicons name="musical-notes" size={32} color="#D4FF4A" />
                </View>
                <Text style={styles.audioUploadTitle}>
                  {audioFile ? 'Audio file selected' : 'Select audio file'}
                </Text>
                <Text style={styles.audioUploadSubtitle}>MP3, WAV, FLAC • Max 100MB</Text>
                <View style={styles.audioUploadButton}>
                  <Ionicons name="cloud-upload" size={16} color="#000" />
                  <Text style={styles.audioUploadButtonText}>Browse</Text>
                </View>
              </Pressable>
            </View>

            {/* LRC Lyric File Upload */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Lyrics (LRC)</Text>
              <Text style={styles.formHint}>
                Upload synchronized lyrics file (.lrc) for karaoke-style display
              </Text>
              <Pressable style={styles.lyricUploadCard}>
                <View style={styles.lyricUploadIcon}>
                  <Ionicons name="text" size={28} color="#D4FF4A" />
                </View>
                <Text style={styles.lyricUploadTitle}>
                  {lrcFile ? 'Lyrics file selected' : 'Upload LRC lyrics file (optional)'}
                </Text>
                <Text style={styles.lyricUploadSubtitle}>LRC format • Synchronized timestamps</Text>
                <View style={styles.lyricUploadActions}>
                  <View style={styles.lyricUploadButton}>
                    <Ionicons name="document" size={14} color="#000" />
                    <Text style={styles.lyricUploadButtonText}>Browse LRC</Text>
                  </View>
                  <Pressable style={styles.lyricCreateButton}>
                    <Ionicons name="create" size={14} color="#D4FF4A" />
                    <Text style={styles.lyricCreateButtonText}>Create Lyrics</Text>
                  </Pressable>
                </View>
                {lrcFile && (
                  <View style={styles.lrcPreview}>
                    <View style={styles.lrcPreviewHeader}>
                      <Ionicons name="musical-note" size={16} color="#D4FF4A" />
                      <Text style={styles.lrcPreviewTitle}>Lyrics Preview</Text>
                      <Pressable onPress={() => setLrcFile(null)}>
                        <Ionicons name="close" size={16} color="#ffffff60" />
                      </Pressable>
                    </View>
                    <Text style={styles.lrcPreviewText} numberOfLines={3}>
                      [00:12.50]First line of lyrics{'\n'}
                      [00:18.20]Second line of lyrics{'\n'}
                      [00:23.10]Third line of lyrics...
                    </Text>
                  </View>
                )}
              </Pressable>
            </View>

            {/* Track Information */}
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Track Title *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter track title"
                placeholderTextColor="#ffffff60"
                value={trackTitle}
                onChangeText={setTrackTitle}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Artist Name *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter artist name"
                placeholderTextColor="#ffffff60"
                value={artistName}
                onChangeText={setArtistName}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Description</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder="Tell us about your track..."
                placeholderTextColor="#ffffff60"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            {/* Upload Settings */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Privacy & Settings</Text>

              <View style={styles.settingsGroup}>
                {[
                  {
                    icon: 'globe',
                    title: 'Public',
                    subtitle: 'Anyone can listen and share',
                    active: true,
                  },
                  {
                    icon: 'lock-closed',
                    title: 'Private',
                    subtitle: 'Only you can access',
                    active: false,
                  },
                  {
                    icon: 'people',
                    title: 'Unlisted',
                    subtitle: 'Anyone with link can listen',
                    active: false,
                  },
                ].map((setting, index) => (
                  <Pressable key={index} style={styles.settingItem}>
                    <View
                      style={[
                        styles.settingIcon,
                        { backgroundColor: setting.active ? '#D4FF4A' : 'rgba(255,255,255,0.1)' },
                      ]}
                    >
                      <Ionicons
                        name={setting.icon as any}
                        size={16}
                        color={setting.active ? '#000' : '#fff'}
                      />
                    </View>
                    <View style={styles.settingContent}>
                      <Text style={styles.settingTitle}>{setting.title}</Text>
                      <Text style={styles.settingSubtitle}>{setting.subtitle}</Text>
                    </View>
                    <View style={[styles.radioButton, setting.active && styles.radioButtonActive]}>
                      {setting.active && <View style={styles.radioButtonInner} />}
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Upload Button */}
            <Pressable
              style={[
                styles.uploadButton,
                (!trackTitle || !artistName) && styles.uploadButtonDisabled,
              ]}
              onPress={handleUpload}
              disabled={!trackTitle || !artistName}
            >
              <Ionicons name="cloud-upload" size={20} color="#000" />
              <Text style={styles.uploadButtonText}>Upload Track</Text>
            </Pressable>
          </View>

          {/* Footer Space */}
          <View style={{ height: 100 }} />
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  formHint: {
    fontSize: 14,
    color: '#ffffff80',
    marginBottom: 8,
  },
  gradient: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
  },
  header: {
    paddingTop: (StatusBar.currentHeight || 0) + 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ffffff80',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  uploadTypes: {
    gap: 12,
  },
  uploadTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  uploadTypeCardActive: {
    borderColor: '#D4FF4A',
    backgroundColor: 'rgba(212, 255, 74, 0.1)',
  },
  uploadTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  uploadTypeContent: {
    flex: 1,
  },
  uploadTypeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  uploadTypeSubtitle: {
    fontSize: 14,
    color: '#ffffff80',
  },
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  audioUploadCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(212, 255, 74, 0.5)',
  },
  audioUploadIcon: {
    marginBottom: 12,
  },
  audioUploadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  audioUploadSubtitle: {
    fontSize: 14,
    color: '#ffffff60',
    marginBottom: 16,
  },
  audioUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4FF4A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  audioUploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  lyricUploadCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(212, 255, 74, 0.5)',
  },
  lyricUploadIcon: {
    marginBottom: 12,
  },
  lyricUploadActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  lyricUploadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  lyricUploadSubtitle: {
    fontSize: 14,
    color: '#ffffff60',
    marginBottom: 16,
  },
  lyricUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4FF4A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  lyricUploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  lyricCreateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 255, 74, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D4FF4A',
    marginLeft: 8,
  },
  lyricCreateButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4FF4A',
  },
  lrcPreview: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  lrcPreviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  lrcPreviewTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 8,
  },
  lrcPreviewText: {
    fontSize: 14,
    color: '#ffffff80',
  },
  settingsGroup: {
    gap: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#ffffff80',
    marginTop: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonActive: {
    borderColor: '#D4FF4A',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D4FF4A',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D4FF4A',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 8,
    marginTop: 20,
  },
  uploadButtonDisabled: {
    backgroundColor: '#ffffff20',
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
});
