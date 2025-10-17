import React, { useState, useEffect } from "react";
import { ScrollView, View, Text, Button, Image, Alert } from 'react-native';
import { Card, Avatar, TextInput, Icon } from 'react-native-paper';
import styles from '../../Styles/styles';
import { useNavigation } from '@react-navigation/native'


const CreateProfile = ({navigation}) => {
    //El hook se crea dentro del componente
    //se crean los hooks
    const [name, setName] = useState(''); //primer parametro es el estado y el segundo función que actualiza ese estado
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [description, setDescription] = useState('');
    const [formValid, setFormValid] = useState(false);

    useEffect(() => {
        const isValid = name.trim() !== '' && 
            lastName.trim() !== '' && 
            email.trim() !== '' && 
            phone.trim() !== '';
        setFormValid(isValid);
    }, [name, lastName, email, phone]);

    //Maneja el guardado del perfil
    const handleSave = () => {
        if (!formValid) {
            Alert.alert('Error', 'Los campos con * son obligatorios', [{ text: 'OK' }])
            return;
        };

        const profileUser = { name, lastName, email, phone, description};
        navigation.navigate('ViewProfile', {profile: profileUser})
    }

    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollContainer}>
                <View style={styles.headerContainer}>
                    <Image
                        source={{ uri: 'http://via.placeholder.com/150' }}
                        style={styles.profileImage}
                    />
                    <Text style={styles.title}>Crear un perfil</Text>
                </View>

                <Card style={styles.card}>
                    <Card.Content>
                        <TextInput
                            label={'Nombre *'}
                            value={name}
                            onChangeText={setName}
                            style={styles.input}
                            left={<TextInput.Icon icon="account"/>}
                            mode='outlined'
                        />

                        <TextInput
                            label={'Apellido *'}
                            value={lastName}
                            onChangeText={setLastName}
                            style={styles.input}
                            left={<TextInput.Icon icon="account-outline" />}
                            mode='outlined'
                        />

                        <TextInput
                            label={'Email *'}
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                            left={<TextInput.Icon icon="email" />}
                            mode='outlined'
                        />

                        <TextInput
                            label={'Télefono *'}
                            value={phone}
                            onChangeText={setPhone}
                            style={styles.input}
                            left={<TextInput.Icon icon="phone" />}
                            mode='outlined'
                        />

                        <TextInput
                            label={'Descripcion'}
                            value={description}
                            onChangeText={setDescription}
                            style={styles.input}
                            left={<TextInput.Icon icon="text" />}
                            mode='outlined'
                        />

                        <Button 
                            title="Guardar Perfil" 
                            mode='contained' 
                            onPress={handleSave} 
                            style={styles.button}
                            disabled={!formValid}
                        />

                        <View style={styles.infoContainer}>
                            <Text style={styles.infoText}>Los campos marcados con * son obligatorios</Text>
                        </View>
                    </Card.Content>
                </Card>
            </ScrollView>
        </View>
    );

}; // Cierre createProfile

export default CreateProfile;