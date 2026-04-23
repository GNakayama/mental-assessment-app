import './src/navigation/types';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AssessmentProvider } from './src/context/AssessmentContext';
import type { RootStackParamList } from './src/navigation/types';
import { QuestionScreen } from './src/screens/QuestionScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AssessmentProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          screenOptions={{
            headerShadowVisible: false,
            headerStyle: { backgroundColor: '#fff' },
            headerTitleStyle: { fontWeight: '600', color: '#0f172a' },
            contentStyle: { backgroundColor: '#fff' },
          }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen
            name="Question"
            component={QuestionScreen}
            options={{ title: 'Assessment', headerBackTitle: 'Home' }}
          />
          <Stack.Screen
            name="Results"
            component={ResultsScreen}
            options={{ title: 'Results', headerBackVisible: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AssessmentProvider>
  );
}
