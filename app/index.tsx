import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function IndexRedirect() {
  const { isAuthenticated } = useAuth();

  // If not authenticated, redirect to /login
  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  // If authenticated, redirect to the main tabs
  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
});
