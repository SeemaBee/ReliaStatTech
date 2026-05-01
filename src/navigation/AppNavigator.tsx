import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { StackParamList } from 'common/types/navigationTypes';
import SplashScreen from 'screens/Splash/Splash';
import OnboardingNavigation from './OnboardingNavigation';
import DashboardNavigation from './DashboardNavigation';
import SetPin from 'screens/Biometrics/SetPin/SetPin';
import VerifyPin from 'screens/Biometrics/VerifyPin/VerifyPin';

const Stack = createNativeStackNavigator<StackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SetPin" component={SetPin} />
        <Stack.Screen name="VerifyPin" component={VerifyPin} />
        
        <Stack.Screen
          name="OnboardingNavigation"
          component={OnboardingNavigation}
        />
        <Stack.Screen
          name="DashboardNavigation"
          component={DashboardNavigation}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
