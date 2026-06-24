import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SignIn = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href="/(auth)/sign-up" className='mt-4 bg-primary text-white p-4 rounded-2xl'>Go to Signup</Link>
    </View>
  )
}

export default SignIn