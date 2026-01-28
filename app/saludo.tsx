import { View } from 'react-native'
import React from 'react'
import { Text } from 'react-native-paper'

export default function saludo() {
    return (
        <View className='flex-1 p-4'>
            <Text variant="titleLarge">Saludo</Text>
        </View>
    )
}