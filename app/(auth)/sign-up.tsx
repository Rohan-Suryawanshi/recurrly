import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SignUp = () => {
  return (
    <View>
      <Text>Signup</Text>
      <Link href="/(auth)/sign-in" className='mt-4 bg-primary text-white p-4 rounded-2xl'>Go to Login</Link>
    </View>
  )
}

export default SignUp