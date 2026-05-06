import API from '../utils/api';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import { NavigationContainer } from '@react-navigation/native';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isAuthenticated, loading } = useSelector(state => state.auth);

  useEffect(() => {
    const interceptor = API.interceptors.response.use(
      res => res,
      err => {
        if (err.isSessionExpired) {
          dispatch(logoutUser());
        }
        return Promise.reject(err);
      },
    );
    return () => API.interceptors.response.eject(interceptor);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Details"
              component={ProductDetailScreen}
              options={{ title: 'Product Details' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
