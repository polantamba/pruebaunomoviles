import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardLibro from '../components/CardLibro' // Asegúrate de importar el componente nuevo

export default function ApiScreen() {

    let URL = 'https://jritsqmet.github.io/web-api/libros.json'
    const [libros, setLibros] = useState([])

    useEffect(() => {
        leer()
    }, [])

    async function leer() {
        const resp = await fetch(URL);
        const json = await resp.json();
        setLibros(json.libros);
    }

    return (
        <View style={styles.container}>
                <FlatList
                    data={libros}
                    renderItem={({ item }: any) =>
                        <CardLibro libro={item} /> 
                    }
                />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#f2f2f2' 
    }
})