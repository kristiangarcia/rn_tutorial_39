import { Icon } from 'react-native-paper'
import '../global.css'
import { Drawer } from "expo-router/drawer"
import CajonNavegacion from '@/components/CajonNavegacion'

export default function Layout() {
    return (
        <Drawer
        drawerContent={(props) => <CajonNavegacion {...props} />}
        screenOptions={{
            headerStyle: {backgroundColor:"#4A90E2"},
            headerTintColor:"white",
            drawerActiveTintColor:"#4A90E2",
            drawerInactiveTintColor:"#333",
            drawerLabelStyle:{ fontSize:16 },
            drawerStyle:{ backgroundColor:"#F0F4F8" },
            drawerItemStyle:{ borderRadius:8 },
        }}>
            <Drawer.Screen name="index" options={{
                title:"Inicio",
                drawerIcon: ({color,size}) => <Icon source="home-outline" size={size} color={color}/>
            }}/>
            <Drawer.Screen name="saludo" options={{
                title:"Saludo del Director",
                drawerIcon: ({color,size}) => <Icon source="account-tie-outline" size={size} color={color}/>
            }}/>
            <Drawer.Screen name="tablon" options={{
                title:"Tablón de Anuncios",
                drawerIcon: ({color,size}) => <Icon source="clipboard-text-outline" size={size} color={color}/>
            }}/>
            <Drawer.Screen name="cursos" options={{
                title:"Cursos Ofertados",
                headerShown:false,
                drawerIcon: ({color,size}) => <Icon source="book-open-outline" size={size} color={color}/>
            }}/>
            <Drawer.Screen name="tramites" options={{
                title:"Trámites Administrativos",
                drawerIcon: ({color,size}) => <Icon source="file-document-outline" size={size} color={color}/>
            }}/>
        </Drawer>
    )
}