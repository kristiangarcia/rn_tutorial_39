import { Stack, useNavigation } from "expo-router"
import { IconButton } from "react-native-paper"

export default function Layout() {
    const navigation = useNavigation()

    return (
        <Stack initialRouteName={"catalogo"}>
            <Stack.Screen name="catalogo" options={{
                title:"Catálogo de Cursos",
                headerLeft: () => <IconButton icon="arrow-left" onPress={navigation.goBack}/>
            }}/>
        </Stack>
    )
}