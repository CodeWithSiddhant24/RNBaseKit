import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { DrawerScreenProps } from '@react-navigation/drawer';

/**
 * Root Navigator Param List
 * Defines all possible routes in the root navigator
 */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};

/**
 * Auth Navigator Param List
 * Defines all possible routes in the authentication flow
 */
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

/**
 * App Tab Navigator Param List
 * Defines all possible routes in the bottom tab navigator
 */
export type AppTabParamList = {
  Agenda: undefined;
  Caseload: undefined;
  Report: undefined;
  Settings: undefined;
};

/**
 * App Navigator Param List
 * Defines all possible routes in the main application
 * (Kept for backward compatibility, but now uses AppTabParamList)
 */
export type AppStackParamList = AppTabParamList;

/**
 * Drawer Navigator Param List
 * Defines all possible routes in the drawer navigator
 */
export type DrawerParamList = {
  Home: NavigatorScreenParams<AppTabParamList>;
  Profile: undefined;
};

/**
 * Root Navigator Screen Props
 * Use this type for components that are screens in the Root Navigator
 */
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

/**
 * Auth Navigator Screen Props
 * Use this type for components that are screens in the Auth Navigator
 */
export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

/**
 * App Tab Navigator Screen Props
 * Use this type for components that are screens in the App Tab Navigator
 */
export type AppTabScreenProps<T extends keyof AppTabParamList> =
  BottomTabScreenProps<AppTabParamList, T>;

/**
 * App Navigator Screen Props
 * Use this type for components that are screens in the App Navigator
 * (Kept for backward compatibility)
 */
export type AppStackScreenProps<T extends keyof AppStackParamList> =
  BottomTabScreenProps<AppStackParamList, T>;

/**
 * Drawer Navigator Screen Props
 * Use this type for components that are screens in the Drawer Navigator
 */
export type DrawerNavigatorScreenProps<T extends keyof DrawerParamList> =
  DrawerScreenProps<DrawerParamList, T>;

/**
 * Global Navigation Props
 * Use this for navigation prop when you need to navigate across different navigators
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

