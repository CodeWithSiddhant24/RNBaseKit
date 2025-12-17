import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { useTheme } from '../theme';
import { Text } from './Text';

export interface AppBarProps {
  title?: string;
}

/**
 * Get display title from route name
 */
const getTitleFromRoute = (routeName: string | undefined): string => {
  if (!routeName) return 'CareBase 24';
  
  const titleMap: Record<string, string> = {
    Agenda: 'Agenda',
    Caseload: 'Caseload',
    Report: 'Report',
    Settings: 'Settings',
    Profile: 'Profile',
    Home: 'Home',
  };

  return titleMap[routeName] || routeName;
};

/**
 * AppBar Component
 * Universal header bar with hamburger menu and title
 */
export const AppBar: React.FC<AppBarProps> = ({ title }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  // Use provided title or get from route name
  const displayTitle = title || getTitleFromRoute(route.name);

  const handleMenuPress = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
          paddingTop: insets.top,
          paddingHorizontal: spacing.md,
          paddingBottom: spacing.sm,
        },
      ]}
    >
      <View style={styles.content}>
        <TouchableOpacity
          onPress={handleMenuPress}
          style={styles.menuButton}
          activeOpacity={0.7}
        >
          <View style={styles.hamburger}>
            <View
              style={[
                styles.hamburgerLine,
                { backgroundColor: colors.text },
              ]}
            />
            <View
              style={[
                styles.hamburgerLine,
                styles.hamburgerLineMiddle,
                { backgroundColor: colors.text },
              ]}
            />
            <View
              style={[
                styles.hamburgerLine,
                { backgroundColor: colors.text },
              ]}
            />
          </View>
        </TouchableOpacity>

        <Text
          variant="h3"
          style={[
            styles.title,
            { color: colors.text },
          ]}
          numberOfLines={1}
        >
          {displayTitle}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    zIndex: 10,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
  },
  menuButton: {
    padding: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamburger: {
    width: 24,
    height: 18,
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  hamburgerLine: {
    height: 2.5,
    width: '100%',
    borderRadius: 1.25,
  },
  hamburgerLineMiddle: {
    marginVertical: 4,
  },
  title: {
    flex: 1,
    fontWeight: '600',
    marginLeft: 0,
  },
});


