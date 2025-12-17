import React from 'react';
import { createDrawerNavigator, DrawerContentComponentProps } from '@react-navigation/drawer';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import type { DrawerParamList } from './NavigationTypes';
import { AppStack } from './AppStack';
import { ProfileScreen } from '../../features/profile/presentation/screens/ProfileScreen';
import { useAuth } from '../../features/auth/presentation/hooks/useAuth';
import { Text } from '../components';
import { useTheme } from '../theme';

const Drawer = createDrawerNavigator<DrawerParamList>();

/**
 * Custom Drawer Content
 * Renders the drawer menu items
 */
const CustomDrawerContent: React.FC<DrawerContentComponentProps> = ({ navigation }) => {
  const { colors, spacing } = useTheme();
  const { logout } = useAuth();

  const handleLogout = async () => {
    navigation.closeDrawer();
    await logout();
  };

  return (
    <View style={[styles.drawerContent, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.drawerHeader,
          {
            paddingTop: spacing.xl,
            paddingHorizontal: spacing.lg,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text variant="h2">
          Menu
        </Text>
      </View>

      <View style={styles.drawerItems}>
        <TouchableOpacity
          style={[
            styles.drawerItem,
            {
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.md,
              borderBottomColor: colors.divider,
            },
          ]}
          onPress={() => {
            navigation.navigate('Home');
            navigation.closeDrawer();
          }}
        >
          <Text variant="body">
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.drawerItem,
            {
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.md,
              borderBottomColor: colors.divider,
            },
          ]}
          onPress={() => {
            navigation.navigate('Profile');
            navigation.closeDrawer();
          }}
        >
          <Text variant="body">
            Profile
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.drawerItem,
            {
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.md,
              borderBottomColor: colors.divider,
            },
          ]}
          onPress={handleLogout}
        >
          <Text variant="body" color="error">
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

/**
 * DrawerNavigator
 * Wraps the AppStack with a drawer navigation
 * Contains: Home (AppStack), Profile, and Logout action
 */
export const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={AppStack}
        options={{
          drawerLabel: 'Home',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerLabel: 'Profile',
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  drawerHeader: {
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  drawerItems: {
    flex: 1,
    paddingTop: 8,
  },
  drawerItem: {
    borderBottomWidth: 1,
  },
});
