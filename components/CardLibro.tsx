import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React, { useState } from 'react'

export default function CardLibro(props: any) {

    const [verModal, setVerModal] = useState(false)

    return (
        <TouchableOpacity style={styles.container} onPress={() => setVerModal(true)}>
            <Text style={styles.cardTitle}>{props.libro.titulo}</Text>
            

            <Image
                style={styles.img}
                source={{ uri: props.libro.detalles.imagen_portada }} 
            />

            <Modal visible={verModal} transparent animationType="fade">
                <View style={styles.modal}>
                    <View style={styles.modalContainer}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            
                            <Text style={styles.label}>Titulo</Text>
                            <Text style={styles.textoPrincipal}>{props.libro.titulo}</Text>

                            <Image
                                style={styles.imgModal}
                                source={{ uri: props.libro.detalles.imagen_portada }} 
                            />

                            <Text style={styles.label}>Año</Text>
                            <Text style={styles.textoInfo}>{props.libro.año}</Text>

                            <Text style={styles.label}>Descripción</Text>
                            <Text style={styles.descripcion}>{props.libro.descripción}</Text>

                            <Text style={styles.label}>Editorial</Text>
                            <Text style={styles.textoInfo}>{props.libro.detalles.editorial}</Text>

                            <Text style={styles.label}>Autor</Text>
                            <Text style={styles.textoInfo}>{props.libro.autor.nombre}</Text>

                            <View style={styles.btnSpacer}>
                                <Button title='cerrar' color="#555" onPress={() => setVerModal(false)} />
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>

        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    img: {
        height: 120, 
        width: "50%",
        borderRadius: 10,
        alignSelf: 'center',
        resizeMode: 'contain' 
    },
    imgModal: {
        height: 150,
        width: 100,
        borderRadius: 10,
        alignSelf: 'center',
        marginVertical: 10,
        resizeMode: 'contain'
    },
    container: {
        backgroundColor: "#fff", 
        minHeight: 200, 
        margin: 10,
        borderRadius: 15,
        padding: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        elevation: 3
    },
    cardTitle: {
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 10,
        textAlign: 'center',
        color: '#333'
    },
    modal: {
        backgroundColor: "#0000007a",
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    modalContainer: {
        backgroundColor: "#ffffff",
        maxHeight: "80%",
        width: 320,
        borderRadius: 20,
        padding: 20,
        elevation: 5
    },
    label: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#888',
        textTransform: 'uppercase',
        marginTop: 10
    },
    textoPrincipal: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    textoInfo: {
        fontSize: 16,
        color: '#333',
    },
    descripcion: {
        fontSize: 14,
        color: '#444',
        textAlign: 'justify',
        lineHeight: 18
    },
    btnSpacer: {
        marginTop: 20,
        marginBottom: 10
    }
})