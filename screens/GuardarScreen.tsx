import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { supabase } from '../supabase/config';

export default function GuardarScreen() {
  
  const [codigo, setCodigo] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const guardar = async () => {

    if (!codigo || !monto || !categoria || !descripcion) {
      alert("Atención todos los campos son obligatorios");
      return;
    }


    const { error } = await supabase
      .from('equipos')
      .insert([
        { 
          codigo: codigo, 
          monto: monto, 
          categoria: categoria, 
          descripcion: descripcion 
        }
      ]);

  
    if (error) {
      alert("Error no se han guardado los datos");
    } else {

      alert("Datos guardados con éxito");
      

      limpiarCampos();
    }
  };

  const limpiarCampos = () => {
    setCodigo('');
    setMonto('');
    setCategoria('');
    setDescripcion('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>REGISTRAR EQUIPO</Text>
      
      <Text style={styles.label}>ID / Código:</Text>
      <TextInput 
        placeholder="Ej: EQ-001" 
        value={codigo} 
        onChangeText={setCodigo} 
        style={styles.input} 
      />

      <Text style={styles.label}>Monto:</Text>
      <TextInput 
        placeholder="Ej: 500.00" 
        value={monto} 
        onChangeText={setMonto} 
        keyboardType="numeric" 
        style={styles.input} 
      />

      <Text style={styles.label}>Categoría:</Text>
      <TextInput 
        placeholder="Ej: Fútbol" 
        value={categoria} 
        onChangeText={setCategoria} 
        style={styles.input} 
      />

      <Text style={styles.label}>Descripción:</Text>
      <TextInput 
        placeholder="Ej: Equipo titular" 
        value={descripcion} 
        onChangeText={setDescripcion} 
        style={styles.input} 
      />

      <View style={styles.btnContainer}>
        <Button title="Registrar" onPress={guardar} color="green" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
    backgroundColor: '#fff'
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 20,
    color: '#333'
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#555'
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    marginBottom: 15, 
    padding: 10, 
    borderRadius: 8,
    fontSize: 16
  },
  btnContainer: {
    marginTop: 10
  }
});