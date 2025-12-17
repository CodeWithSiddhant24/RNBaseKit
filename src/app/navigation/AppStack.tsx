import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { AppTabParamList } from './NavigationTypes';
import { AgendaScreen } from '../../features/agenda/presentation/screens';
import { CaseloadScreen } from '../../features/caseload/presentation/screens';
import { ReportScreen } from '../../features/report/presentation/screens';
import { SettingsScreen } from '../../features/settings/presentation/screens';

const Tab = createBottomTabNavigator<AppTabParamList>();

/**
 * AppStack
 * Bottom tab navigator for authenticated users
 * Contains 4 main tabs: Agenda, Caseload, Report, Settings
 */
export const AppStack: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Agenda"
      screenOptions={{
        headerShown: false,
        // tabBarIcon: ({ color, size }) => {
        //   // Add icons here later
        //   return null;
        // },
      }}
    >
      <Tab.Screen
        name="Agenda"
        component={AgendaScreen}
        options={{
          // tabBarIcon: ({ color, size }) => {
          //   // Add icon here later
          //   return null;
          // },
        }}
      />
      <Tab.Screen
        name="Caseload"
        component={CaseloadScreen}
        options={{
          // tabBarIcon: ({ color, size }) => {
          //   // Add icon here later
          //   return null;
          // },
        }}
      />
      <Tab.Screen
        name="Report"
        component={ReportScreen}
        options={{
          // tabBarIcon: ({ color, size }) => {
          //   // Add icon here later
          //   return null;
          // },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          // tabBarIcon: ({ color, size }) => {
          //   // Add icon here later
          //   return null;
          // },
        }}
      />
    </Tab.Navigator>
  );
};

