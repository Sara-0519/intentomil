import React, { useState, useEffect } from "react";
import { ScrollView, View, Button} from 'react-native';
import { Card, Avatar, Divider, List, FAB , Text} from 'react-native-paper';
import styles from '../../Styles/styles';
import { useNavigation } from '@react-navigation/native'

const ViewProfile = ({ route, navigation }) => {

    const { profile } = route.params;

    useEffect(() => {
        console.log('Visualizando perfil de:', profile.name);
    }, [profile.name]);

    const handleVolver = () => {
        navigation.goBack();
    };

    const getInitials = () => {
        return `${profile.name}${profile.lastName}`.toUpperCase();
    }

    return (
        <ScrollView>
            <View style={styles.profileHeader}>
                <Avatar.Text
                    size={100}
                    label={getInitials()}
                    style={styles.avatar}
                />
                <Text style={styles.profileName}>
                    {profile.name} {profile.lastName}
                </Text>
            </View>

            <View>
                <Card style={styles.profileCard}>
                    <Card.Content>
                        <Text style={styles.sectionTitle}>Información de Contacto</Text>
                        <Divider style={styles.divider} />

                        <List.Item
                            title="Email"
                            description={profile.email}
                            left={props => <List.Icon {...props} icon="email" />}
                            style={styles.listItem}
                        />

                        <List.Item
                            title="Teléfono"
                            description={profile.phone}
                            left={props => <List.Icon {...props} icon="phone" />}
                            style={styles.listItem}
                        />
                    </Card.Content>
                </Card>
            </View>

            <View>
                {profile.description && (
                    <Card style={styles.profileCard}>
                        <Card.Content>
                            <Text style={styles.sectionTitle}>Acerca de mí</Text>
                            <Divider style={styles.divider} />
                            <Text style={styles.biografia}>
                                {profile.description}
                            </Text>
                        </Card.Content>
                    </Card>
                )}
            </View>

            <View style={styles.metaInfo}>
                <Text 
                    onPress={() => navigation.navigate("EditProfile",{profile})}>
                    Editar Perfil
                </Text>
            </View>

            <View style={styles.buttonContainer}>
                <FAB 
                style={styles.fab}
                icon="arrow-left"
                onPress={handleVolver}
                label="Volver"
                />
            </View>

        </ScrollView>
    );
}; // Componente principal

export default ViewProfile;