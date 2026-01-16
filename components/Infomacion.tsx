import React from 'react';
import { Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';

export default function Informacion({ item }: any) {
    return (
        <TouchableOpacity
            style={styles.item}
            onPress={() => Alert.alert("Detalle", `ID: ${item.codigo}\nCategoría: ${item.categoria}\nDesc: ${item.descripcion}`)}
        >
            <Text style={styles.text}>{item.categoria} - ${item.monto}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    item: {
        padding: 15,
        borderBottomWidth: 1, 
        borderColor: '#ddd', 
        backgroundColor: '#fff'
    },
    text: { 
        fontSize: 16 
    }
});