import { FloatingPlayer, GenreCarousel } from '@/components/shared/advanced-search-components';
import { FloatingSearchBar, WaveformVisualizer } from '@/components/shared/search-components';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

// Mock data for trending searches and results
const TRENDING_SEARCHES = [
  'Lo-fi Hip Hop',
  'Indie Rock',
  'Electronic Dance',
  'Jazz Fusion',
  'Ambient',
  'Alternative',
  'Synthwave',
  'Neo Soul',
];

const QUICK_FILTERS = [
  { id: 'all', title: 'All', icon: 'grid' },
  { id: 'tracks', title: 'Tracks', icon: 'musical-note' },
  { id: 'artists', title: 'Artists', icon: 'person' },
  { id: 'albums', title: 'Albums', icon: 'disc' },
  { id: 'playlists', title: 'Playlists', icon: 'list' },
];

const FEATURED_ARTISTS = [
  {
    id: '1',
    name: 'Luna Eclipse',
    genre: 'Electronic',
    followers: '2.1M',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300',
    verified: true,
  },
  {
    id: '2',
    name: 'Midnight Collective',
    genre: 'Lo-Fi',
    followers: '890K',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300',
    verified: false,
  },
  {
    id: '3',
    name: 'Neon Dreams',
    genre: 'Synthwave',
    followers: '1.5M',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300',
    verified: true,
  },
];

const TRENDING_TRACKS = [
  {
    id: '1',
    title: 'Cosmic Journey',
    artist: 'Luna Eclipse',
    duration: '3:24',
    plays: '12.5M',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300',
    trending: true,
  },
  {
    id: '2',
    title: 'Night Vibes',
    artist: 'Midnight Collective',
    duration: '2:58',
    plays: '8.7M',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300',
    trending: true,
  },
  {
    id: '3',
    title: 'Electric Dreams',
    artist: 'Neon Dreams',
    duration: '4:12',
    plays: '15.2M',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300',
    trending: true,
  },
];

const GENRE_DATA = [
  {
    id: '1',
    name: 'Electronic',
    color: '#D4FF4A',
    gradient: ['#D4FF4A', '#A8E6CF'],
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    trackCount: 125000,
  },
  {
    id: '2',
    name: 'Lo-Fi Hip Hop',
    color: '#ff6b9d',
    gradient: ['#ff6b9d', '#c44569'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    trackCount: 89000,
  },
  {
    id: '3',
    name: 'Jazz Fusion',
    color: '#4ecdc4',
    gradient: ['#4ecdc4', '#45b7d1'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    trackCount: 45000,
  },
  {
    id: '4',
    name: 'Indie Rock',
    color: '#45b7d1',
    gradient: ['#45b7d1', '#96c93f'],
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    trackCount: 78000,
  },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [showPlayer, setShowPlayer] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const searchBarAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(searchBarAnim, {
        toValue: isSearchFocused ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(headerAnim, {
        toValue: isSearchFocused ? 0 : 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isSearchFocused]);

  const TrendingChip = ({ text }: { text: string }) => (
    <Pressable style={styles.trendingChip}>
      <Ionicons name="trending-up" size={14} color="#D4FF4A" />
      <Text style={styles.trendingChipText}>{text}</Text>
    </Pressable>
  );

  const FilterChip = ({ filter }: { filter: any }) => (
    <Pressable
      style={[styles.filterChip, activeFilter === filter.id && styles.filterChipActive]}
      onPress={() => setActiveFilter(filter.id)}
    >
      <Ionicons
        name={filter.icon as any}
        size={16}
        color={activeFilter === filter.id ? '#000' : '#fff'}
      />
      <Text
        style={[styles.filterChipText, activeFilter === filter.id && styles.filterChipTextActive]}
      >
        {filter.title}
      </Text>
    </Pressable>
  );

  const ArtistCard = ({ artist }: { artist: any }) => (
    <Pressable style={styles.artistCard}>
      <View style={styles.artistImageContainer}>
        <Image source={{ uri: artist.image }} style={styles.artistImage} />
        {artist.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={12} color="#000" />
          </View>
        )}
      </View>
      <View style={styles.artistInfo}>
        <Text style={styles.artistName}>{artist.name}</Text>
        <Text style={styles.artistGenre}>{artist.genre}</Text>
        <Text style={styles.artistFollowers}>{artist.followers} followers</Text>
      </View>
      <Pressable style={styles.followButton}>
        <Text style={styles.followButtonText}>Follow</Text>
      </Pressable>
    </Pressable>
  );

  const TrackCard = ({ track, index }: { track: any; index: number }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 150,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    };

    const handlePlayPress = () => {
      setIsPlaying(!isPlaying);
      setCurrentTrack(track);
      setShowPlayer(true);
    };

    return (
      <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
        <Pressable style={styles.trackCard} onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <View style={styles.trackImageContainer}>
            <Image source={{ uri: track.cover }} style={styles.trackImage} />
            <Pressable style={styles.playButton} onPress={handlePlayPress}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={16} color="#000" />
            </Pressable>
            {track.trending && (
              <View style={styles.trendingBadge}>
                <Ionicons name="trending-up" size={12} color="#D4FF4A" />
              </View>
            )}
          </View>
          <View style={styles.trackInfo}>
            <Text style={styles.trackTitle}>{track.title}</Text>
            <Text style={styles.trackArtist}>{track.artist}</Text>
            <View style={styles.trackMeta}>
              <Text style={styles.trackDuration}>{track.duration}</Text>
              <Text style={styles.trackPlays}>{track.plays} plays</Text>
            </View>
            {isPlaying && (
              <View style={styles.waveformContainer}>
                <WaveformVisualizer isPlaying={isPlaying} />
              </View>
            )}
          </View>
          <Pressable style={styles.trackMoreButton}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#ffffff60" />
          </Pressable>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background */}
      <View style={styles.backgroundContainer}>
        <View style={styles.gradient} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: headerAnim }]}>
          <Text style={styles.headerTitle}>Discover</Text>
          <Text style={styles.headerSubtitle}>Find your next favorite track</Text>
        </Animated.View>

        {/* Enhanced Search Bar */}
        <Animated.View
          style={[
            styles.searchSection,
            {
              paddingTop: searchBarAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, (StatusBar.currentHeight || 0) + 20],
              }),
            },
          ]}
        >
          <View style={styles.searchBarContainer}>
            <FloatingSearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Search tracks, artists, albums..."
            />
            {isSearchFocused && (
              <Pressable onPress={() => setIsSearchFocused(false)}>
                <Text style={styles.cancelButton}>Cancel</Text>
              </Pressable>
            )}
          </View>
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {!searchQuery && !isSearchFocused ? (
            <>
              {/* Quick Filters */}
              <Animated.View style={[styles.section, { transform: [{ translateY: slideAnim }] }]}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.filtersContainer}
                >
                  {QUICK_FILTERS.map(filter => (
                    <FilterChip key={filter.id} filter={filter} />
                  ))}
                </ScrollView>
              </Animated.View>

              {/* Genre Carousel */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Explore Genres</Text>
                <GenreCarousel
                  genres={GENRE_DATA}
                  onGenreSelect={genre => {
                    console.log('Selected genre:', genre);
                    setActiveFilter('tracks');
                    setSearchQuery(genre.name.toLowerCase());
                  }}
                />
              </View>

              {/* Trending Searches */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trending Now</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.trendingContainer}
                >
                  {TRENDING_SEARCHES.map((search, index) => (
                    <TrendingChip key={index} text={search} />
                  ))}
                </ScrollView>
              </View>

              {/* Featured Artists */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Featured Artists</Text>
                  <Pressable>
                    <Text style={styles.seeAllButton}>See All</Text>
                  </Pressable>
                </View>
                {FEATURED_ARTISTS.map(artist => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </View>

              {/* Trending Tracks */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Trending Tracks</Text>
                  <Pressable>
                    <Text style={styles.seeAllButton}>See All</Text>
                  </Pressable>
                </View>
                {TRENDING_TRACKS.map((track, index) => (
                  <TrackCard key={track.id} track={track} index={index} />
                ))}
              </View>
            </>
          ) : (
            // Search Results
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {searchQuery ? `Results for "${searchQuery}"` : 'Start typing to search'}
              </Text>
              {searchQuery && (
                <View style={styles.searchResults}>
                  <Text style={styles.noResults}>
                    No results found. Try a different search term.
                  </Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </Animated.View>

      {/* Floating Player */}
      <FloatingPlayer
        track={currentTrack}
        isVisible={showPlayer}
        onPress={() => {
          console.log('Open full player for:', currentTrack?.title);
          // Navigate to full player screen
        }}
      />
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
    backgroundColor: '#0a0a0f',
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
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ffffff80',
    textAlign: 'center',
  },
  searchSection: {
    marginBottom: 20,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  cancelButton: {
    fontSize: 16,
    color: '#D4FF4A',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAllButton: {
    fontSize: 16,
    color: '#D4FF4A',
    fontWeight: '600',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 8,
  },
  filterChipActive: {
    backgroundColor: '#D4FF4A',
    borderColor: '#D4FF4A',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  filterChipTextActive: {
    color: '#000',
  },
  trendingContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(212, 255, 74, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212, 255, 74, 0.3)',
    gap: 6,
  },
  trendingChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4FF4A',
  },
  artistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  artistImageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  artistImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  artistInfo: {
    flex: 1,
  },
  artistName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  artistGenre: {
    fontSize: 14,
    color: '#ffffff80',
    marginBottom: 2,
  },
  artistFollowers: {
    fontSize: 12,
    color: '#ffffff60',
  },
  followButton: {
    backgroundColor: '#D4FF4A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  trackImageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  trackImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  playButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(212, 255, 74, 0.9)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
  },
  trendingBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  trackArtist: {
    fontSize: 14,
    color: '#ffffff80',
    marginBottom: 4,
  },
  trackMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  trackDuration: {
    fontSize: 12,
    color: '#ffffff60',
  },
  trackPlays: {
    fontSize: 12,
    color: '#D4FF4A',
    fontWeight: '600',
  },
  trackMoreButton: {
    padding: 8,
  },
  searchResults: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  noResults: {
    fontSize: 16,
    color: '#ffffff60',
    textAlign: 'center',
  },
  waveformContainer: {
    marginTop: 8,
    paddingVertical: 4,
  },
});
