import { MusicUploadCard } from '@/components/shared/upload-card';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const STATS = [
  { label: 'Playlists', value: '12' },
  { label: 'Following', value: '284' },
  { label: 'Followers', value: '1.2K' },
];

const QUICK_ACTIONS = [
  { id: 'liked', icon: 'heart', title: 'Liked Songs', count: '127', color: '#D4FF4A' },
  { id: 'downloads', icon: 'download', title: 'Downloads', count: '34', color: '#D4FF4A' },
  { id: 'recent', icon: 'time', title: 'Recently Played', count: '67', color: '#D4FF4A' },
];

export function ProfileContainer() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [fadeAnim] = useState(new Animated.Value(0));

  // Animate on mount
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background Gradient */}
      <View style={styles.backgroundContainer}>
        <View style={styles.gradient} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Your Profile</Text>
              <Text style={styles.userName}>Music Lover</Text>
            </View>
            <Pressable style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={24} color="#fff" />
            </Pressable>
          </View>
        </Animated.View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={40} color="#ffffff60" />
              </View>
            )}
            <Pressable style={styles.cameraButton}>
              <Ionicons name="camera" size={16} color="#000" />
            </Pressable>
          </View>

          <Text style={styles.displayName}>Alex Johnson</Text>
          <Text style={styles.username}>@alexmusic</Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            {STATS.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickActions}>
            {QUICK_ACTIONS.map(action => (
              <Pressable key={action.id} style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon as any} size={20} color="#000" />
                </View>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionCount}>{action.count} items</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ffffff40" />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Upload Profile Image */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Picture</Text>
          <MusicUploadCard
            title="Update Profile Image"
            imageUrl={profileImage}
            onImageChange={setProfileImage}
            placeholder="Tap to upload a profile picture"
            uploadFolder="profile"
            uploadTags={['profile-picture']}
          />
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsContainer}>
            {[
              { icon: 'person-outline', title: 'Edit Profile', subtitle: 'Name, username, bio' },
              {
                icon: 'notifications-outline',
                title: 'Notifications',
                subtitle: 'Push, email, recommendations',
              },
              { icon: 'shield-outline', title: 'Privacy', subtitle: 'Profile visibility, data' },
              {
                icon: 'card-outline',
                title: 'Subscription',
                subtitle: 'Premium features, billing',
              },
            ].map((setting, index) => (
              <Pressable key={index} style={styles.settingItem}>
                <View style={styles.settingIcon}>
                  <Ionicons name={setting.icon as any} size={20} color="#D4FF4A" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>{setting.title}</Text>
                  <Text style={styles.settingSubtitle}>{setting.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ffffff40" />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Footer Space */}
        <View style={{ height: 120 }} />
      </ScrollView>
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
  gradient: {
    flex: 1,
    backgroundColor: '#1a1a2e', // Dark purple background matching home
  },
  scrollView: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    paddingTop: (StatusBar.currentHeight || 0) + 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#ffffff80',
    marginBottom: 5,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  settingsButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  // Profile Section
  profileSection: {
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#D4FF4A',
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ffffff20',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1a1a2e',
  },
  displayName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    color: '#ffffff80',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 14,
    color: '#ffffff60',
    marginTop: 2,
  },
  // Sections
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  // Quick Actions
  quickActions: {
    gap: 12,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  actionCount: {
    fontSize: 14,
    color: '#ffffff60',
    marginTop: 2,
  },
  // Settings
  settingsContainer: {
    gap: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 255, 74, 0.2)',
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
    color: '#ffffff60',
    marginTop: 2,
  },
});
