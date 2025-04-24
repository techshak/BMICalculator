import React from 'react';
import { TouchableOpacity, View, Platform } from 'react-native';
import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';

export const CustomTabButton = ({ children, onPress, accessibilityState }: BottomTabBarButtonProps) => {
  const isSelected = accessibilityState?.selected;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        ...(isSelected ? { top: -20 } : {}),
      }}
    >
      <View
        style={{
          width: isSelected ? 60 : 50,
          height: isSelected ? 60 : 50,
          borderRadius: 30,
          backgroundColor:  isSelected ?"#fff":'#000',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: isSelected ?'#fff':"000",
          shadowOffset: isSelected ?{ width: 0, height: 5 }:{ width: 0, height: 0 },
          shadowOpacity: isSelected ?0.2:0,
          shadowRadius: isSelected ?3:0,
          elevation: isSelected ?5:0,
        }}
      >
        {children}
      </View>
    </TouchableOpacity>
  );
};
