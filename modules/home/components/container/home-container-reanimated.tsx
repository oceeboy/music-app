import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HEADER_HEIGHT = 100;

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
  const scrollY = useSharedValue(0);

  // Scroll handler
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // Animated styles for different components
  const headerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, HEADER_HEIGHT], [1, 0], Extrapolate.CLAMP);

    const scale = interpolate(scrollY.value, [0, HEADER_HEIGHT], [1, 0.9], Extrapolate.CLAMP);

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const backgroundAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [0, 200], [0, -30], Extrapolate.CLAMP);

    return {
      transform: [{ translateY }],
    };
  });

  return (
    <View style={styles.container}>
      {/* Animated Background */}
      <Animated.View style={[styles.backgroundContainer, backgroundAnimatedStyle]}>
        <View style={styles.gradient} />
      </Animated.View>

      {/* Main Content */}
      <Animated.ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Header Section */}
        <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <View style={styles.headerTop}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>Good evening</Text>
              <Text style={styles.userName}>Music Lover</Text>
            </View>
            <TouchableOpacity style={styles.profileButton}>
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
        </Animated.View>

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
      </Animated.ScrollView>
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
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
    fontWeight: 'bold',
    color: '#fff',
  },
  profileButton: {
    padding: 5,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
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
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 14,
    color: '#D4FF4A',
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (SCREEN_WIDTH - 60) / 2,
    height: 60,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '600',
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
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  playlistTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 3,
  },
  playlistSubtitle: {
    fontSize: 12,
    color: '#ffffff80',
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  trackImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600',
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  recommendedCard: {
    width: (SCREEN_WIDTH - 60) / 2,
    marginBottom: 15,
  },
  recommendedImage: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendedText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
} as const;
