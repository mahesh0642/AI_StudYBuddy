import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AuthScreen } from '@/features/auth/auth'

const login = () => {
  return (
      <AuthScreen mode='login'/>
  )
}

export default login

