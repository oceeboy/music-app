import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useCloudinaryUpload } from '../../hooks/useCloudinaryUpload';

export interface MusicUploadCardProps {
  title: string;
  imageUrl?: string | null;
  onImageChange?: (url: string | null) => void;
  style?: ViewStyle;
  uploadFolder?: string;
  uploadTags?: string[];
  placeholder?: string;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const SUPPORTED_FORMATS = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/heic',
  'image/heif',
];

export function MusicUploadCard({
  title,
  imageUrl,
  onImageChange,
  style,
  uploadFolder = 'music',
  uploadTags = ['music-app'],
  placeholder = 'Tap to add cover art',
}: MusicUploadCardProps) {
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [localName, setLocalName] = useState<string>('Uploaded image');
  const [localSize, setLocalSize] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const { uploadImage, loading, error, url } = useCloudinaryUpload();

  // Indeterminate progress animation
  const progress = useSharedValue(0);
  useEffect(() => {
    if (loading) {
      progress.value = withRepeat(
        withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      cancelAnimation(progress);
      progress.value = 0;
    }
  }, [loading]);

  const progressStyle = useAnimatedStyle(() => {
    const tx = containerWidth === 0 ? 0 : -containerWidth + progress.value * containerWidth;
    return { transform: [{ translateX: tx }] };
  }, [containerWidth]);

  useEffect(() => {
    if (url && onImageChange) {
      onImageChange(url);
      // Clear local preview once uploaded
      setLocalUri(null);
      setLocalName('Track artwork');
      setLocalSize(null);
    }
  }, [url, onImageChange]);

  const displayUrl = url || imageUrl || localUri;
  const fileName = localName;
  const fileSize = localSize ? `${(localSize / 1024).toFixed(1)} KB` : '';

  const uploadStatus = useMemo(() => {
    if (error) return { status: 'error' as const, message: error, color: '#ef4444' };
    if (loading)
      return { status: 'uploading' as const, message: 'Processing...', color: '#D4FF4A' };
    if (url || imageUrl) return { status: 'complete' as const, message: 'Ready', color: '#10b981' };
    return { status: 'idle' as const, message: '', color: '#6b7280' };
  }, [error, loading, url, imageUrl]);

  const validateImage = (size?: number | null, type?: string | null) => {
    if (typeof size === 'number' && size > MAX_FILE_SIZE) return 'File too large (max 10MB)';
    if (type && !SUPPORTED_FORMATS.includes(type)) return 'Unsupported format';
    return null;
  };

  const handlePick = useCallback(async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        // Silent fail: permissions denied
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: false,
        quality: 0.9,
      });

      if (result.canceled) return;

      const asset = result.assets?.[0];
      if (!asset) return;

      const validationError = validateImage(asset.fileSize ?? null, asset.mimeType ?? null);
      if (validationError) {
        console.warn('Invalid image:', validationError);
        return;
      }

      const filename = asset.fileName || 'artwork.jpg';
      const mimeType = asset.mimeType || 'image/jpeg';

      setLocalUri(asset.uri);
      setLocalName(filename);
      setLocalSize(asset.fileSize ?? null);

      // Upload with music-specific settings
      await uploadImage(
        { uri: asset.uri, name: filename, type: mimeType },
        { folder: uploadFolder, tags: uploadTags, allowDeleteToken: false }
      );
    } catch (error) {
      console.warn('Image upload error:', error);
    }
  }, [uploadFolder, uploadTags, uploadImage]);

  return (
    <View style={[styles.container, style]}>
      {displayUrl ? (
        <View
          style={styles.artworkCard}
          onLayout={e => setContainerWidth(e.nativeEvent.layout.width)}
        >
          {/* Upload Progress */}
          {loading && (
            <View style={styles.progressTrack}>
              <Animated.View style={[styles.progressFill, progressStyle]} />
            </View>
          )}

          {/* Album Artwork */}
          <View style={styles.artworkContainer}>
            <Image source={{ uri: displayUrl }} style={styles.artwork} resizeMode="cover" />

            {/* Status Indicator */}
            {uploadStatus.status !== 'idle' && (
              <View style={styles.statusOverlay}>
                <View
                  style={[
                    styles.statusBadge,
                    { borderColor: uploadStatus.color, backgroundColor: `${uploadStatus.color}15` },
                  ]}
                >
                  {uploadStatus.status === 'uploading' && (
                    <ActivityIndicator size="small" color={uploadStatus.color} />
                  )}
                  {uploadStatus.status === 'error' && (
                    <Ionicons name="alert-circle" size={16} color={uploadStatus.color} />
                  )}
                  {uploadStatus.status === 'complete' && (
                    <Ionicons name="checkmark-circle" size={16} color={uploadStatus.color} />
                  )}
                  <Text style={[styles.statusLabel, { color: uploadStatus.color }]}>
                    {uploadStatus.message}
                  </Text>
                </View>
              </View>
            )}

            {/* Change Artwork Button */}
            {!loading && (
              <Pressable
                style={styles.changeButton}
                onPress={handlePick}
                accessibilityLabel={`Change ${title}`}
              >
                <Ionicons name="camera" size={18} color="#fff" />
              </Pressable>
            )}
          </View>

          {/* Track Info */}
          <View style={styles.trackInfo}>
            <Text numberOfLines={1} style={styles.trackTitle}>
              {localName}
            </Text>
            {fileSize && <Text style={styles.trackSize}>{fileSize}</Text>}
          </View>
        </View>
      ) : (
        <Pressable
          onPress={handlePick}
          disabled={loading}
          style={({ pressed }) => [styles.uploadZone, pressed && styles.uploadZonePressed]}
        >
          <View style={styles.uploadIcon}>
            {loading ? (
              <ActivityIndicator size="large" color="#D4FF4A" />
            ) : (
              <Ionicons name="musical-notes" size={32} color="#D4FF4A" />
            )}
          </View>
          <Text style={styles.uploadTitle}>{title}</Text>
          <Text style={styles.uploadHint}>{placeholder}</Text>
          <View style={styles.formatInfo}>
            <Ionicons name="information-circle-outline" size={16} color="#9ca3af" />
            <Text style={styles.formatText}>JPEG, PNG, WebP • Max 10MB</Text>
          </View>
        </Pressable>
      )}

      {error && (
        <Text style={styles.errorMessage} numberOfLines={2}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  // Album artwork display
  artworkCard: {
    backgroundColor: '#1f1f1f',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  progressTrack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    zIndex: 10,
  },
  progressFill: {
    height: '100%',
    width: '100%',
    backgroundColor: '#D4FF4A',
  },
  artworkContainer: {
    position: 'relative',
    alignSelf: 'center',
    marginBottom: 12,
  },
  artwork: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#374151',
  },
  statusOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  changeButton: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1f1f1f',
  },
  trackInfo: {
    alignItems: 'center',
  },
  trackTitle: {
    fontSize: 14,
    color: '#f9fafb',
    fontWeight: '600',
    textAlign: 'center',
  },
  trackSize: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },
  // Upload zone
  uploadZone: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#D4FF4A',
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  uploadZonePressed: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#a855f7',
  },
  uploadIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  uploadTitle: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '700',
    marginBottom: 4,
  },
  uploadHint: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  formatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formatText: {
    fontSize: 12,
    color: '#9ca3af',
    marginLeft: 6,
  },
  errorMessage: {
    marginTop: 12,
    fontSize: 12,
    color: '#ef4444',
    textAlign: 'center',
  },
});
