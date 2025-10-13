import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock data for the music app
const FEATURED_PLAYLISTS = [
  {
    id: '1',
    title: 'Daily Mix 1',
    subtitle: 'Made for you',
    color: '#FF6B6B',
  },
  {
    id: '2',
    title: 'Discover Weekly',
    subtitle: 'Your weekly mixtape',
    color: '#4ECDC4',
  },
  {
    id: '3',
    title: 'Release Radar',
    subtitle: 'New releases',
    color: '#45B7D1',
  },
];

const RECENT_TRACKS = [
  {
    id: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    duration: '3:20',
  },
  {
    id: '2',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    duration: '2:54',
  },
  {
    id: '3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    duration: '3:23',
  },
  {
    id: '4',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    duration: '2:58',
  },
];

export function HomeContainer() {
  const router = useRouter();
  function navigateToProfile() {
    router.push('/profile');
  }
  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={styles.backgroundContainer}>
        <View style={styles.gradient} />
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>Good evening</Text>
              <Text style={styles.userName}>Music Lover</Text>
            </View>
            <TouchableOpacity onPress={navigateToProfile} style={styles.profileButton}>
              <Ionicons name="person-circle-outline" size={32} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="settings-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <QuickActionsSection />

        {/* Featured Playlists */}
        <FeaturedPlaylistsSection />

        {/* Recently Played */}
        <RecentlyPlayedSection />

        {/* Recommended */}
        <RecommendedSection />

        {/* Extra space for scroll */}
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

// Quick Actions Component
const QuickActionsSection = () => (
  <View style={styles.section}>
    <View style={styles.quickActions}>
      <QuickActionCard icon="heart" title="Liked Songs" color="#FF6B6B" />
      <QuickActionCard icon="download" title="Downloaded" color="#4ECDC4" />
      <QuickActionCard icon="time" title="Recently Played" color="#45B7D1" />
      <QuickActionCard icon="radio" title="Radio" color="#96CEB4" />
    </View>
  </View>
);

const QuickActionCard = ({ icon, title, color }: { icon: any; title: string; color: string }) => (
  <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: color }]}>
    <Ionicons name={icon} size={24} color="#fff" />
    <Text style={styles.quickActionText}>{title}</Text>
  </TouchableOpacity>
);

// Featured Playlists Component
const FeaturedPlaylistsSection = () => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Made for you</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
      {FEATURED_PLAYLISTS.map(playlist => (
        <PlaylistCard key={playlist.id} playlist={playlist} />
      ))}
    </ScrollView>
  </View>
);

const PlaylistCard = ({ playlist }: { playlist: any }) => (
  <TouchableOpacity style={styles.playlistCard}>
    <View style={[styles.playlistImage, { backgroundColor: playlist.color }]}>
      <Ionicons name="musical-notes" size={40} color="#fff" />
    </View>
    <Text style={styles.playlistTitle}>{playlist.title}</Text>
    <Text style={styles.playlistSubtitle}>{playlist.subtitle}</Text>
  </TouchableOpacity>
);

// Recently Played Component
const RecentlyPlayedSection = () => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Recently played</Text>
      <TouchableOpacity>
        <Text style={styles.seeAllText}>See all</Text>
      </TouchableOpacity>
    </View>
    {RECENT_TRACKS.map(track => (
      <TrackItem key={track.id} track={track} />
    ))}
  </View>
);

const TrackItem = ({ track }: { track: any }) => (
  <TouchableOpacity style={styles.trackItem}>
    <View style={styles.trackImagePlaceholder}>
      <Ionicons name="musical-note" size={20} color="#999" />
    </View>
    <View style={styles.trackInfo}>
      <Text style={styles.trackTitle}>{track.title}</Text>
      <Text style={styles.trackArtist}>{track.artist}</Text>
    </View>
    <Text style={styles.trackDuration}>{track.duration}</Text>
    <TouchableOpacity style={styles.trackMore}>
      <Ionicons name="ellipsis-horizontal" size={20} color="#999" />
    </TouchableOpacity>
  </TouchableOpacity>
);

// Recommended Section
const RecommendedSection = () => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Recommended for you</Text>
    <View style={styles.recommendedGrid}>
      {[1, 2, 3, 4].map(item => (
        <TouchableOpacity key={item} style={styles.recommendedCard}>
          <View
            style={[styles.recommendedImage, { backgroundColor: `hsl(${item * 80}, 70%, 60%)` }]}
          >
            <Ionicons name="musical-notes" size={24} color="#fff" />
          </View>
          <Text style={styles.recommendedText}>Mix {item}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundContainer: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  gradient: {
    flex: 1,
    backgroundColor: '#1a1a2e', // Dark purple background
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: (StatusBar.currentHeight || 0) + 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'flex-start' as const,
    marginBottom: 20,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: '#ffffff80',
    marginBottom: 5,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#fff',
  },
  profileButton: {
    padding: 5,
  },
  headerActions: {
    flexDirection: 'row' as const,
    justifyContent: 'flex-end' as const,
  },
  actionButton: {
    padding: 10,
    marginLeft: 10,
    borderRadius: 20,
    backgroundColor: '#ffffff20',
  },
  section: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: '#fff',
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 14,
    color: '#D4FF4A',
    fontWeight: '600' as const,
  },
  quickActions: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    justifyContent: 'space-between' as const,
  },
  quickActionCard: {
    width: (SCREEN_WIDTH - 60) / 2,
    height: 60,
    borderRadius: 12,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '600' as const,
    marginLeft: 12,
    fontSize: 14,
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  playlistCard: {
    marginRight: 15,
    width: 150,
  },
  playlistImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 10,
  },
  playlistTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#fff',
    marginBottom: 3,
  },
  playlistSubtitle: {
    fontSize: 12,
    color: '#ffffff80',
  },
  trackItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: 12,
  },
  trackImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#fff',
    marginBottom: 2,
  },
  trackArtist: {
    fontSize: 14,
    color: '#ffffff80',
  },
  trackDuration: {
    fontSize: 12,
    color: '#ffffff60',
    marginRight: 15,
  },
  trackMore: {
    padding: 5,
  },
  recommendedGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    justifyContent: 'space-between' as const,
  },
  recommendedCard: {
    width: (SCREEN_WIDTH - 60) / 2,
    marginBottom: 15,
  },
  recommendedImage: {
    flex: 1,
    height: 100,
    borderRadius: 12,
    marginBottom: 8,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  recommendedText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#fff',
  },
};
