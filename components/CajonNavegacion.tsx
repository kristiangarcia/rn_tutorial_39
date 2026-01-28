import { View } from 'react-native'
import React from 'react'
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer'
import { Avatar, List, Text } from 'react-native-paper'

export default function CajonNavegacion(props:any) {
    return (
        <DrawerContentScrollView {...props}>
            <View className='items-center gap-2 p-4'>
                <Avatar.Icon size={64} icon="account"/>
                <Text variant="titleMedium">Hermenegildo Pérez</Text>
                <Text variant="bodySmall" style={{ color: 'gray' }}>
                    hp@educaand.juntadeandalucia.es
                </Text>
            </View>
            <View className='p-8'>
                <List.Item
                    title="Tablón de Anuncios"
                    left={(props) => <List.Icon {...props} icon="clipboard-text" />}
                    onPress={() => props.navigation.navigate('tablon')}
                />
                <List.Item
                    title="Cursos"
                    left={(props) => <List.Icon {...props} icon="book-open" />}
                    onPress={() => props.navigation.navigate('cursos')}
                />
                <List.Item
                    title="Trámites"
                    left={(props) => <List.Icon {...props} icon="file-document" />}
                    onPress={() => props.navigation.navigate('tramites')}
                />
            </View>
            <View className='h-full justify-end'>
                <DrawerItem
                    label="Inicio"
                    onPress={ () => props.navigation.navigate("index")}
                />
                <DrawerItem
                    label="Saludo del Director"
                    onPress={ () => props.navigation.navigate("saludo")}
                />
            </View>
        </DrawerContentScrollView>
    )
}