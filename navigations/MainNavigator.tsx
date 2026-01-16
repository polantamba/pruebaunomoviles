import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import WelcomeScreen from '../screens/WelcomeScreen';
import GuardarScreen from '../screens/GuardarScreen'; 
import LeerScreen from '../screens/LeerScreen';       
import EditarScreen from '../screens/EditarScreen';   
import ApiScreen from '../screens/ApiScreen';         

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


function MyTabs() {
    return (
        <Tab.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
            <Tab.Screen 
                name="Registro" 
                component={GuardarScreen} 
                options={{ title: 'Agregar Equipo' }} 
            />
            <Tab.Screen 
                name="Lista" 
                component={LeerScreen} 
                options={{ title: 'Listado' }}
            />
            <Tab.Screen 
                name="Gestión" 
                component={EditarScreen} 
                options={{ title: 'Editar/Eliminar' }}
            />
            <Tab.Screen 
                name="API" 
                component={ApiScreen} 
                options={{ title: 'Libros API' }}
            />
        </Tab.Navigator>
    );
}

export default function MainNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                
                <Stack.Screen name="Tabs" component={MyTabs} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}