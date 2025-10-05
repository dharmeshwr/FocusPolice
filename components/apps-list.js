import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import * as Application from 'expo-application';

// Mock data for Expo Go (since we can't access real installed apps)
const MOCK_APPS = [
  { packageName: 'com.android.chrome', appName: 'Chrome', icon: '📱' },
  { packageName: 'com.google.android.gm', appName: 'Gmail', icon: '✉️' },
  { packageName: 'com.whatsapp', appName: 'WhatsApp', icon: '💬' },
  { packageName: 'com.instagram.android', appName: 'Instagram', icon: '📷' },
  { packageName: 'com.facebook.katana', appName: 'Facebook', icon: '👥' },
  { packageName: 'com.google.android.youtube', appName: 'YouTube', icon: '▶️' },
  { packageName: 'com.spotify.music', appName: 'Spotify', icon: '🎵' },
  { packageName: 'com.twitter.android', appName: 'Twitter', icon: '🐦' },
  { packageName: 'com.google.android.apps.maps', appName: 'Google Maps', icon: '🗺️' },
  { packageName: 'com.netflix.mediaclient', appName: 'Netflix', icon: '🎬' },
  { packageName: 'com.amazon.mShop.android', appName: 'Amazon', icon: '🛒' },
  { packageName: 'com.google.android.apps.photos', appName: 'Google Photos', icon: '📸' },
  { packageName: 'com.microsoft.office.outlook', appName: 'Outlook', icon: '📧' },
  { packageName: 'com.slack', appName: 'Slack', icon: '💼' },
  { packageName: 'com.zhiliaoapp.musically', appName: 'TikTok', icon: '🎥' },
];

export const AppList = () => {
  const [apps, setApps] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpoGo, setIsExpoGo] = useState(false);

  useEffect(() => {
    fetchInstalledApps();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredApps(apps);
    } else {
      const filtered = apps.filter((app) =>
        app.appName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredApps(filtered);
    }
  }, [searchQuery, apps]);

  const fetchInstalledApps = async () => {
    try {
      setLoading(true);

      // Check if running in Expo Go
      const applicationName = Application.applicationName;
      const isRunningInExpoGo = applicationName?.includes('Expo Go');
      setIsExpoGo(isRunningInExpoGo);

      if (isRunningInExpoGo) {
        // Use mock data in Expo Go
        console.log('Running in Expo Go - using mock data');
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate loading
        const sortedApps = [...MOCK_APPS].sort((a, b) =>
          a.appName.localeCompare(b.appName)
        );
        setApps(sortedApps);
        setFilteredApps(sortedApps);
      } else {
        // In a real build, you would use a native module here
        // For example: const installedApps = await InstalledApps.getApps();
        console.log('Running in custom build - implement native module');
        setApps([]);
        setFilteredApps([]);
      }
    } catch (error) {
      console.error('Error fetching installed apps:', error);
      // Fallback to mock data
      setApps(MOCK_APPS);
      setFilteredApps(MOCK_APPS);
    } finally {
      setLoading(false);
    }
  };

  const renderAppItem = ({ item }) => (
    <TouchableOpacity style={styles.appItem}>
      <View style={styles.appIconContainer}>
        <Text style={styles.appIconEmoji}>{item.icon}</Text>
      </View>
      <View style={styles.appInfo}>
        <Text style={styles.appName} numberOfLines={1}>
          {item.appName}
        </Text>
        <Text style={styles.packageName} numberOfLines={1}>
          {item.packageName}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading apps...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Installed Apps ({filteredApps.length})
          {isExpoGo && <Text style={styles.mockBadge}> • Mock Data</Text>}
        </Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search apps..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {isExpoGo && (
          <Text style={styles.expoWarning}>
            ⚠️ Running in Expo Go - showing mock data. Build with EAS to access real apps.
          </Text>
        )}
      </View>

      <FlatList
        data={filteredApps}
        renderItem={renderAppItem}
        keyExtractor={(item) => item.packageName}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No apps found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  mockBadge: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#FF9500',
  },
  searchInput: {
    height: 44,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },
  expoWarning: {
    marginTop: 8,
    fontSize: 12,
    color: '#FF9500',
    fontStyle: 'italic',
  },
  listContent: {
    padding: 16,
  },
  appItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appIconEmoji: {
    fontSize: 28,
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  packageName: {
    fontSize: 12,
    color: '#666',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
