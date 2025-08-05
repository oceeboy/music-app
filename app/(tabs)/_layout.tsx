import { Ionicons } from '@expo/vector-icons';
import { Stack, Tabs, usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type TextStyle, type ViewStyle } from 'react-native';

type Route = '/' | '/home' | '/search' | '/add' | '/library' | '/profile';
type Tab = {
  name: string;
  route: Route;
  icon: keyof typeof Ionicons.glyphMap;
  iconOutline: keyof typeof Ionicons.glyphMap;
};

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const activeTab = pathname.split('/').pop()?.toLowerCase();

  const tabs: Tab[] = [
    { name: 'Home', route: '/home', icon: 'home', iconOutline: 'home-outline' },
    { name: 'Search', route: '/search', icon: 'search', iconOutline: 'search-outline' },
    { name: 'Add', route: '/add', icon: 'add-circle', iconOutline: 'add-circle-outline' },
    { name: 'Library', route: '/library', icon: 'library', iconOutline: 'library-outline' },
    {
      name: 'Profile',
      route: '/profile',
      icon: 'person-circle',
      iconOutline: 'person-circle-outline',
    },
  ];

  const handleTabPress = (tab: Tab) => {
    if (pathname !== tab.route) {
      router.push(tab.route);
    }
  };

  const renderTab = (tab: Tab) => {
    const isActive = activeTab === tab.name.toLowerCase();
    return (
      <Pressable
        key={tab.name}
        onPress={() => handleTabPress(tab)}
        style={({ pressed }) => [
          styles.tabButton,
          isActive && styles.activeTabButton,
          pressed && !isActive && styles.pressedTabButton,
        ]}
        accessibilityLabel={`Go to ${tab.name}`}
        accessibilityRole="button"
      >
        {isActive ? (
          <View style={styles.activeTabContent}>
            <Ionicons name={tab.icon} size={22} color="#000" style={styles.activeIcon} />
            <Text style={styles.activeTabText}>{tab.name}</Text>
          </View>
        ) : (
          <Ionicons name={tab.iconOutline} size={22} color="#999" />
        )}
      </Pressable>
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Tabs screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
        <Tabs.Screen name="home" options={{ title: 'Home' }} />
        <Tabs.Screen name="search" options={{ title: 'Search' }} />
        <Tabs.Screen name="add" options={{ title: 'Add' }} />
        <Tabs.Screen name="library" options={{ title: 'Library' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      </Tabs>

      {/* Floating Custom Tab Bar */}
      <View style={styles.tabBarContainer}>
        <View style={styles.tabBar}>{tabs.map(renderTab)}</View>
      </View>
    </>
  );
}

type Styles = {
  tabBarContainer: ViewStyle;
  //   header: ViewStyle;
  //   headerTitle: TextStyle;
  //   seeAllText: TextStyle;
  tabBar: ViewStyle;
  tabButton: ViewStyle;
  activeTabButton: ViewStyle;
  pressedTabButton: ViewStyle;
  activeTabContent: ViewStyle;
  activeIcon: TextStyle;
  activeTabText: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  tabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: '#000',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 100,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    minWidth: 50,
    borderRadius: 10,
  },
  pressedTabButton: {
    opacity: 0.7,
  },
  activeTabButton: {
    backgroundColor: '#D4FF4A',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  activeTabContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeIcon: {
    marginRight: 6,
  },
  activeTabText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
  },
});
