import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {
    const [nombre, setNombre] = useState('');

    const irAlMenu = () => {
        if (!nombre.trim()) {
            Alert.alert("Error", "Escribe tu nombre");
            return;
        }
    
        navigation.replace('Tabs');
    };

    return (
        <View style={styles.centered}>
            <Text style={styles.title}>BIENVENIDO</Text>
            <TextInput
                placeholder="Tu Nombre"
                value={nombre}
                onChangeText={setNombre}
                style={styles.input}
            />
            <Button title="Ingresar" onPress={irAlMenu} />
        </View>
    );
}

const styles = StyleSheet.create({
    centered: { flex: 1, 
        justifyContent: 'center', 
        padding: 20 
    },
    title: { fontSize: 24, 
        textAlign: 'center', 
        marginBottom: 20, 
        fontWeight: 'bold' 
    },
    input: { borderWidth: 1, 
        borderColor: '#ccc', 
        padding: 10, 
        marginBottom: 20, 
        borderRadius: 5, 
        width: '80%' }
});