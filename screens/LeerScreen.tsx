import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Alert, StyleSheet } from 'react-native';
import { supabase } from '../supabase/config';
import Informacion from '../components/Infomacion';


export default function LeerScreen({ navigation }: any) {
    const [lista, setLista] = useState<any[]>([]);
    const [idBusqueda, setIdBusqueda] = useState('');

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            cargarTodo();
        });
        return unsubscribe;
    }, [navigation]);

    const cargarTodo = async () => {
        const { data } = await supabase.from('equipos').select('*');
        if (data) setLista(data);
    };

    const buscarUno = async () => {
        const { data } = await supabase.from('equipos').select('*').eq('codigo', idBusqueda);
        if (data && data.length > 0) {
            Alert.alert("Encontrado", `Monto: ${data[0].monto}\nCategoría: ${data[0].categoria}`);
        } else {
            Alert.alert("Error", "ID no existe");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Buscar por ID:</Text>
            <View style={{ flexDirection: 'row', marginBottom: 15 }}>
                <TextInput
                    style={styles.inputSearch}
                    placeholder="ID"
                    value={idBusqueda}
                    onChangeText={setIdBusqueda}
                />
                <Button title="Buscar" onPress={buscarUno} />
            </View>
            <Text style={styles.label}>Lista Completa:</Text>
            <FlatList
                data={lista}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <Informacion item={item} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, 
        padding: 20 
    },
    label: { fontWeight: 'bold', 
        marginTop: 10 
    },
    inputSearch: { flex: 1, 
        borderWidth: 1, 
        borderColor: '#ccc', 
        padding: 8, 
        marginRight: 5, 
        borderRadius: 5
    }
});