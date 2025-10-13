import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.8;
const CARD_HEIGHT = height * 0.25;
const SPACING = 20;

interface GenreCarouselProps {
  genres: Array<{
    id: string;
    name: string;
    color: string;
    gradient: string[];
    image: string;
    trackCount: number;
  }>;
  onGenreSelect?: (genre: any) => void;
}

export const GenreCarousel: React.FC<GenreCarouselProps> = ({ genres, onGenreSelect }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderGenreCard = ({ item, index }: { item: any; index: number }) => {
    const inputRange = [(index - 1) * CARD_WIDTH, index * CARD_WIDTH, (index + 1) * CARD_WIDTH];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.8, 1, 0.8],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.6, 1, 0.6],
      extrapolate: 'clamp',
    });

    const rotateY = scrollX.interpolate({
      inputRange,
      outputRange: ['-45deg', '0deg', '45deg'],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          styles.genreCard,
          {
            transform: [{ scale }, { perspective: 1000 }, { rotateY }],
            opacity,
          },
        ]}
      >
        <Pressable style={styles.genreCardContent} onPress={() => onGenreSelect?.(item)}>
          <Image source={{ uri: item.image }} style={styles.genreImage} />
          <View style={styles.genreOverlay}>
            <View style={styles.genreInfo}>
              <Text style={styles.genreName}>{item.name}</Text>
              <Text style={styles.genreTrackCount}>{item.trackCount.toLocaleString()} tracks</Text>
            </View>
            <View style={[styles.genreAccent, { backgroundColor: item.color }]} />
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={genres}
        renderItem={renderGenreCard}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={styles.listContainer}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
        onMomentumScrollEnd={event => {
          const newIndex = Math.round(event.nativeEvent.contentOffset.x / CARD_WIDTH);
          setCurrentIndex(newIndex);
        }}
      />

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {genres.map((_, index) => {
          const opacity = scrollX.interpolate({
            inputRange: [(index - 1) * CARD_WIDTH, index * CARD_WIDTH, (index + 1) * CARD_WIDTH],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          const scale = scrollX.interpolate({
            inputRange: [(index - 1) * CARD_WIDTH, index * CARD_WIDTH, (index + 1) * CARD_WIDTH],
            outputRange: [0.8, 1.2, 0.8],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.paginationDot,
                {
                  opacity,
                  transform: [{ scale }],
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

interface ParallaxHeaderProps {
  scrollY: Animated.Value;
  title: string;
  subtitle: string;
}

export const ParallaxHeader: React.FC<ParallaxHeaderProps> = ({ scrollY, title, subtitle }) => {
  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, -100],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const titleScale = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      style={[
        styles.parallaxHeader,
        {
          transform: [{ translateY: headerTranslateY }],
          opacity: headerOpacity,
        },
      ]}
    >
      <Animated.Text
        style={[
          styles.parallaxTitle,
          {
            transform: [{ scale: titleScale }],
          },
        ]}
      >
        {title}
      </Animated.Text>
      <Text style={styles.parallaxSubtitle}>{subtitle}</Text>
    </Animated.View>
  );
};

interface FloatingPlayerProps {
  track?: any;
  isVisible: boolean;
  onPress?: () => void;
}

export const FloatingPlayer: React.FC<FloatingPlayerProps> = ({ track, isVisible, onPress }) => {
  const translateY = useRef(new Animated.Value(100)).current;
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isVisible ? 0 : 100,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  if (!track) return null;

  return (
    <Animated.View
      style={[
        styles.floatingPlayer,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <Pressable style={styles.floatingPlayerContent} onPress={onPress}>
        <Image source={{ uri: track.cover }} style={styles.floatingPlayerImage} />
        <View style={styles.floatingPlayerInfo}>
          <Text style={styles.floatingPlayerTitle} numberOfLines={1}>
            {track.title}
          </Text>
          <Text style={styles.floatingPlayerArtist} numberOfLines={1}>
            {track.artist}
          </Text>
        </View>
        <Pressable style={styles.floatingPlayerButton} onPress={() => setIsPlaying(!isPlaying)}>
          <Ionicons name={isPlaying ? 'pause' : 'play'} size={24} color="#000" />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: CARD_HEIGHT + 60,
  },
  listContainer: {
    paddingHorizontal: (width - CARD_WIDTH) / 2,
  },
  genreCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: SPACING / 2,
  },
  genreCardContent: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  genreImage: {
    width: '100%',
    height: '100%',
  },
  genreOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
    padding: 20,
  },
  genreInfo: {
    marginBottom: 10,
  },
  genreName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  genreTrackCount: {
    fontSize: 14,
    color: '#ffffff80',
  },
  genreAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D4FF4A',
  },
  parallaxHeader: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  parallaxTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  parallaxSubtitle: {
    fontSize: 16,
    color: '#ffffff80',
    textAlign: 'center',
  },
  floatingPlayer: {
    position: 'absolute',
    bottom: 90,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  floatingPlayerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  floatingPlayerImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  floatingPlayerInfo: {
    flex: 1,
  },
  floatingPlayerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  floatingPlayerArtist: {
    fontSize: 14,
    color: '#00000080',
  },
  floatingPlayerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
