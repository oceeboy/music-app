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

// Mock data for library
const LIBRARY_SECTIONS = [
  {
    id: 'recent',
    title: 'Recently Played',
    items: [
      { id: '1', title: 'Blinding Lights', artist: 'The Weeknd', type: 'song', color: '#FF6B6B' },
      {
        id: '2',
        title: 'Watermelon Sugar',
        artist: 'Harry Styles',
        type: 'song',
        color: '#4ECDC4',
      },
      { id: '3', title: 'Levitating', artist: 'Dua Lipa', type: 'song', color: '#45B7D1' },
    ],
  },
  {
    id: 'playlists',
    title: 'Your Playlists',
    items: [
      { id: '4', title: 'Chill Vibes', artist: '23 songs', type: 'playlist', color: '#96CEB4' },
      { id: '5', title: 'Workout Mix', artist: '45 songs', type: 'playlist', color: '#FFEAA7' },
      { id: '6', title: 'Road Trip', artist: '67 songs', type: 'playlist', color: '#DDA0DD' },
    ],
  },
  {
    id: 'artists',
    title: 'Favorite Artists',
    items: [
      {
        id: '7',
        title: 'The Weeknd',
        artist: '12.4M monthly listeners',
        type: 'artist',
        color: '#FF6B6B',
      },
      {
        id: '8',
        title: 'Billie Eilish',
        artist: '8.2M monthly listeners',
        type: 'artist',
        color: '#74b9ff',
      },
      {
        id: '9',
        title: 'Post Malone',
        artist: '15.6M monthly listeners',
        type: 'artist',
        color: '#fd79a8',
      },
    ],
  },
  {
    id: 'albums',
    title: 'Downloaded Albums',
    items: [
      { id: '10', title: 'After Hours', artist: 'The Weeknd', type: 'album', color: '#e17055' },
      { id: '11', title: 'Fine Line', artist: 'Harry Styles', type: 'album', color: '#00b894' },
      { id: '12', title: 'Future Nostalgia', artist: 'Dua Lipa', type: 'album', color: '#0984e3' },
    ],
  },
];

const QUICK_ACCESS = [
  { id: 'liked', icon: 'heart', title: 'Liked Songs', count: '247', color: '#D4FF4A' },
  { id: 'downloaded', icon: 'download', title: 'Downloaded Music', count: '89', color: '#D4FF4A' },
  { id: 'podcasts', icon: 'radio', title: 'Your Podcasts', count: '12', color: '#D4FF4A' },
];

const FILTER_TABS = ['All', 'Playlists', 'Artists', 'Albums', 'Downloaded'];

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [fadeAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const getIconForType = (type: string) => {
    switch (type) {
      case 'song':
        return 'musical-note';
      case 'playlist':
        return 'list';
      case 'artist':
        return 'person';
      case 'album':
        return 'disc';
      default:
        return 'musical-notes';
    }
  };

  const LibraryItem = ({ item }: { item: any }) => (
    <Pressable style={styles.libraryItem}>
      <View style={[styles.itemArtwork, { backgroundColor: item.color }]}>
        <Ionicons name={getIconForType(item.type)} size={24} color="#fff" />
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.itemSubtitle} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
      <Pressable style={styles.itemAction}>
        <Ionicons name="ellipsis-horizontal" size={20} color="#ffffff60" />
      </Pressable>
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
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Your Library</Text>
            <View style={styles.headerActions}>
              <Pressable style={styles.headerButton}>
                <Ionicons name="search" size={24} color="#D4FF4A" />
              </Pressable>
              <Pressable style={styles.headerButton}>
                <Ionicons name="add" size={24} color="#D4FF4A" />
              </Pressable>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#ffffff60" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search your library"
              placeholderTextColor="#ffffff60"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')} style={styles.clearButton}>
                <Ionicons name="close-circle" size={20} color="#ffffff60" />
              </Pressable>
            )}
          </View>

          {/* Filter Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterContainer}
            contentContainerStyle={styles.filterContent}
          >
            {FILTER_TABS.map(filter => (
              <Pressable
                key={filter}
                style={[styles.filterTab, activeFilter === filter && styles.filterTabActive]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}
                >
                  {filter}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Quick Access */}
          <View style={styles.section}>
            <View style={styles.quickAccessGrid}>
              {QUICK_ACCESS.map(item => (
                <Pressable key={item.id} style={styles.quickAccessCard}>
                  <View style={[styles.quickAccessIcon, { backgroundColor: item.color }]}>
                    <Ionicons name={item.icon as any} size={20} color="#000" />
                  </View>
                  <Text style={styles.quickAccessTitle}>{item.title}</Text>
                  <Text style={styles.quickAccessCount}>{item.count} items</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Library Sections */}
          {LIBRARY_SECTIONS.map(section => (
            <View key={section.id} style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Pressable>
                  <Text style={styles.seeAllText}>See all</Text>
                </Pressable>
              </View>

              <View style={styles.sectionItems}>
                {section.items.map(item => (
                  <LibraryItem key={item.id} item={item} />
                ))}
              </View>
            </View>
          ))}

          {/* Recently Added */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recently Added</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {[1, 2, 3, 4, 5].map(i => (
                <Pressable key={i} style={styles.recentCard}>
                  <View style={[styles.recentArtwork, { backgroundColor: '#D4FF4A' }]}>
                    <Ionicons name="musical-notes" size={32} color="#000" />
                  </View>
                  <Text style={styles.recentTitle}>New Album {i}</Text>
                  <Text style={styles.recentArtist}>Various Artists</Text>
                </Pressable>
              ))}
            </ScrollView>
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
  gradient: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
  },
  header: {
    paddingTop: (StatusBar.currentHeight || 0) + 70,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 16,
  },
  headerButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  clearButton: {
    padding: 4,
  },
  filterContainer: {
    marginBottom: 8,
  },
  filterContent: {
    gap: 12,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterTabActive: {
    backgroundColor: '#D4FF4A',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  filterTextActive: {
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    paddingBottom: 4,
  },
  seeAllText: {
    fontSize: 14,
    color: '#D4FF4A',
    fontWeight: '600',
  },
  quickAccessGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickAccessCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  quickAccessIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickAccessTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 2,
  },
  quickAccessCount: {
    fontSize: 10,
    color: '#ffffff60',
    textAlign: 'center',
  },
  sectionItems: {
    gap: 8,
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 12,
  },
  itemArtwork: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#ffffff80',
  },
  itemAction: {
    padding: 8,
  },
  horizontalScrollContent: {
    paddingTop: 8,
    gap: 16,
    paddingRight: 20,
  },
  recentCard: {
    width: 140,
  },
  recentArtwork: {
    width: 140,
    height: 140,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  recentArtist: {
    fontSize: 12,
    color: '#ffffff80',
  },
});
