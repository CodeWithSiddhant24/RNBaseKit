import React from 'react';
import {
  View,
  ViewProps,
  StyleSheet,
  ViewStyle,
  ScrollView,
  ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

export interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  safeArea?: boolean;
  safeAreaTop?: boolean;
  safeAreaBottom?: boolean;
  padding?: boolean;
  style?: ViewStyle | ViewStyle[];
  contentContainerStyle?: ViewStyle | ViewStyle[];
  scrollViewProps?: ScrollViewProps;
}

/**
 * Screen Component
 * Base screen wrapper with safe area, scrolling, and theme support
 */
export const Screen: React.FC<ScreenProps> = ({
  children,
  scrollable = false,
  safeArea = true,
  safeAreaTop = true,
  safeAreaBottom = true,
  padding = true,
  style,
  contentContainerStyle,
  scrollViewProps,
  ...props
}) => {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const getSafeAreaStyle = (): ViewStyle => {
    return {
      paddingTop: safeArea && safeAreaTop ? insets.top : 0,
      paddingBottom: safeArea && safeAreaBottom ? insets.bottom : 0,
      paddingLeft: safeArea ? insets.left : 0,
      paddingRight: safeArea ? insets.right : 0,
    };
  };

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: colors.background,
    ...getSafeAreaStyle(),
    ...(padding && { paddingHorizontal: spacing.md }),
  };

  if (scrollable) {
    return (
      <View style={[styles.container, containerStyle, style]} {...props}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            padding && { paddingVertical: spacing.md },
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

