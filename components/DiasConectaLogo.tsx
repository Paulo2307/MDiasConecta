import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

interface LogoProps {
  size?: 'small' | 'large';
  lightText?: boolean;
}

export default function DiasConectaLogo({ size = 'large', lightText = false }: LogoProps) {
  const isLarge = size === 'large';
  
  return (
    <View style={styles.container}>
      {/* Top Graphic Emblem */}
      <View style={[styles.emblemContainer, isLarge ? styles.emblemLarge : styles.emblemSmall]}>
        {/* Globe icon in background */}
        <MaterialCommunityIcons 
          name="earth" 
          size={isLarge ? 50 : 30} 
          color="#FFD700" 
          style={styles.globe} 
        />
        
        {/* Wheat stalk on the left */}
        <MaterialCommunityIcons 
          name="barley" 
          size={isLarge ? 30 : 18} 
          color="#FFD700" 
          style={styles.wheatLeft} 
        />
        
        {/* Factory/House on the right */}
        <FontAwesome5 
          name="industry" 
          size={isLarge ? 20 : 12} 
          color="#FFD700" 
          style={styles.factoryRight} 
        />
      </View>

      {/* Brand Text */}
      <Text style={[
        styles.title, 
        isLarge ? styles.titleLarge : styles.titleSmall,
        { color: lightText ? '#FFFFFF' : '#0048C6' }
      ]}>
        M. DIAS CONECTA
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emblemLarge: {
    width: 90,
    height: 70,
  },
  emblemSmall: {
    width: 50,
    height: 40,
  },
  globe: {
    opacity: 0.9,
  },
  wheatLeft: {
    position: 'absolute',
    left: -5,
    top: 15,
    transform: [{ rotate: '-25deg' }],
  },
  factoryRight: {
    position: 'absolute',
    right: -2,
    bottom: 12,
  },
  title: {
    fontFamily: 'sans-serif',
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  titleLarge: {
    fontSize: 22,
  },
  titleSmall: {
    fontSize: 14,
  },
});
