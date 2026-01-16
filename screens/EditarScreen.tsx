import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { supabase } from '../supabase/config';

export default function EditarScreen() {
  const [idBusqueda, setIdBusqueda] = useState('');
  const [monto, setMonto] = useState('');
  const [cat, setCat] = useState('');

  const limpiar = () => {
    setIdBusqueda('');
    setMonto('');
    setCat('');
  };

  const editar = async () => {
    if (!idBusqueda.trim()) {
    alert("Error");
      return;
    }

    const { error } = await supabase
      .from('equipos')
      .update({ monto: monto, categoria: cat })
      .eq('codigo', idBusqueda);

    if (error) {
      alert("Error");
    } else {
      alert("Éxito");
      limpiar();
    }
  };

  const eliminar = async () => {
    if (!idBusqueda.trim()) {
      alert("Error id vacío");
      return;
    }

    const { error } = await supabase
      .from('equipos')
      .delete()
      .eq('codigo', idBusqueda);

    if (error) {
    alert("Error");
    } else {
    alert("Eliminado");
      limpiar();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GESTIÓN </Text>

      <Text style={styles.label}>ID del Equipo:</Text>
      <TextInput
        placeholder="Ej: 101"
        value={idBusqueda}
        onChangeText={setIdBusqueda}
        style={styles.input}
      />

      <View style={styles.separator} />

      <Text style={styles.label}>Datos para editar:</Text>
      <TextInput
        placeholder="Nuevo Monto"
        value={monto}
        onChangeText={setMonto}
        keyboardType='numeric'
        style={styles.input}
      />
      <TextInput
        placeholder="Nueva Categoría"
        value={cat}
        onChangeText={setCat}
        style={styles.input}
      />

      <View style={{ gap: 10, marginTop: 10 }}>
        <Button title="Editar" onPress={editar} color="#007AFF" />
        <Button title="Eliminar" onPress={eliminar} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  title: { fontSize: 22, 
    textAlign: 'center', 
    marginBottom: 20, 
    fontWeight: 'bold' 
  },
  label: { marginBottom: 5, 
    fontWeight: 'bold', 
    color: '#555' 
  },
  input: { borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 5
  },
  separator: { height: 1, 
    backgroundColor: '#ddd', 
    marginVertical: 15 
  }
});