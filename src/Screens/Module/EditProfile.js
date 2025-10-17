import React, { useState, useEffect } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Card, TextInput, Button } from "react-native-paper";
import styles from "../../Styles/styles";

const EditProfile = ({ route, navigation }) => {
  const { profile } = route.params;

  const [name, setName] = useState(profile.name);
  const [lastName, setLastName] = useState(profile.lastName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [description, setDescription] = useState(profile.description);

  const handleSave = () => {
    const updatedProfile = { name, lastName, email, phone, description };
    // Pasamos los nuevos datos al volver
    navigation.navigate("ViewProfile", { profile: updatedProfile });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.title}>Editar Perfil</Text>

        <Card style={styles.card}>
          <Card.Content>
            <TextInput
              label={'Nombre'}
              value={name}
              onChangeText={setName}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
              mode='outlined'
              Placeholder="Nombre"

            />
            <TextInput
              label={'Apellido'}
              value={lastName}
              onChangeText={setLastName}
              style={styles.input}
              left={<TextInput.Icon icon="account-outline" />}
              mode='outlined'
              placeholder="Apellido"
            />
            <TextInput
              label={'Email'}
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
              mode='outlined'
              placeholder="Email"
            />
            <TextInput
              label={'Télefono'}
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
              left={<TextInput.Icon icon="phone" />}
              mode='outlined'
              placeholder="Teléfono"
            />
            <TextInput
              label={'Descripcion'}
              value={description}
              onChangeText={setDescription}
              style={styles.input}
              left={<TextInput.Icon icon="text" />}
              mode='outlined'
              placeholder="Acerca de mí"

            />

            <Button 
              title="Guardar Cambios" 
              mode="contained"
              onPress={handleSave}
              style={styles.buttonEdit}
           />
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

export default EditProfile;