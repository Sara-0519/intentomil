import React, { useState, useEffect } from "react";
import {View, ScrollView, Alert, RefreshControl} from 'react-native';
import { Card, Avatar, Text, Searchbar, FAB, Portal, Dialog, Button } from 'react-native-paper';
import { AsyncStorage} from "react-native-async-storage/async-storage";
import styles from '../../Styles/styles';
 
const ProfileList = ({navigation})=>{
    const [profiles, setProfiles] = useState([]);
    const [profileFilter, setProfileFilter] = useState ([]);
    const [loading, setLoading] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [selectProfile, setSelectProfile] = useState();
    const [searchQuery, setSearchQuery] = useState('');
    const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
 
    const useAsyncStorage = (key) =>{
        const getData = async ()=>{
            try{
                const jsonValue = await AsyncStorage.getItem(key);
                return jsonValue != null ? JSON.parse(jsonValue) : null;
            }
            catch(error){
                console.log('Error cargando la información:', error);
                return null;
            }
        };
 
        const storeData = async (value) =>{
            try{
                const jsonValue = JSON.stringify(value)
                await AsyncStorage.setItem(key, jsonValue);
                return true
 
            }catch(error){
                console.log('Ocurrio un error guardando los datos', error)
                return false;
            }
        };
 
        const removeData = async ()=>{
            try{
                await AsyncStorage.removeItem(key);
                return true;
            }catch(error){
                console.log('Error eliminando datos', error);
                return false;
            }
        };
 
        return {getData, storeData, removeData};
    };//End useAsyncStorage
 
    const { getData, storeData } = useAsyncStorage('@perfiles_usuarios');
 
    useEffect(()=>{
        loadProfiles()
    },[]);
 
    useEffect(() => {
    if (searchQuery) {
      const filtrados = profiles.filter(perfil =>
        profiles.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profiles.apellido.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profiles.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setProfileFilter(filtrados);
    } else {
      setProfileFilter(profiles);
    }
  }, [searchQuery, profiles]);
 
  const loadProfiles = async () => {
    setLoading(true);
    try {
      const perfilesGuardados = await getData();
      if (perfilesGuardados && Array.isArray(perfilesGuardados)) {
        // Ordenar por fecha de creación (más recientes primero)
        const perfilesOrdenados = perfilesGuardados.sort((a, b) =>
          new Date(b.fechaCreacion) - new Date(a.fechaCreacion)
        );
        setProfiles(perfilesOrdenados);
        setProfileFilter(perfilesOrdenados);
      } else {
        setProfiles([]);
        setProfileFilter([]);
      }
    } catch (error) {
      console.error('Error cargando perfiles:', error);
      Alert.alert('Error', 'No se pudieron cargar los perfiles');
    } finally {
      setLoading(false);
    }
  };
 
  const onRefresh = async () => {
    setRefresh(true);
    await cargarPerfiles();
    setRefresh(false);
  };
 
  const eliminarPerfil = async (perfilId) => {
    try {
      const perfilesActualizados = profiles.filter(p => p.id !== perfilId);
      const guardado = await storeData(perfilesActualizados);
      
      if (guardado) {
        setProfiles(perfilesActualizados);
        Alert.alert('Éxito', 'Perfil eliminado correctamente');
      } else {
        Alert.alert('Error', 'No se pudo eliminar el perfil');
      }
    } catch (error) {
      console.error('Error eliminando perfil:', error);
      Alert.alert('Error', 'Error al eliminar el perfil');
    }
    setDeleteDialogVisible(false);
    setSelectProfile(null);
  };
 
  const limpiarTodo = async () => {
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que quieres eliminar TODOS los perfiles? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar Todo',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('@perfiles_usuarios');
              setProfiles([]);
              setProfileFilter([]);
              Alert.alert('Éxito', 'Todos los perfiles han sido eliminados');
            } catch (error) {
              console.error('Error limpiando AsyncStorage:', error);
              Alert.alert('Error', 'No se pudieron eliminar los perfiles');
            }
          }
        }
      ]
    );
  };
 
  const verPerfil = (perfil) => {
    navigation.navigate('ViewProfile', { profiles, fromList: true });
  };
 
  const editarPerfil = (perfil) => {
    navigation.navigate('CreateProfile', { perfilEditar: perfil });
  };
 
  const getInitials = (nombre, apellido) => {
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  };
 
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Buscar perfiles..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
        {profiles.length > 0 && (
          <Chip icon="account-multiple" style={styles.countChip}>
            {profileFilter.length} de {profiles.length} perfiles
          </Chip>
        )}
      </View>
 
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refresh}
            onRefresh={onRefresh}
            colors={['#6200EE']}
          />
        }
      >
        {profileFilter.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyTitle}>No hay perfiles guardados</Text>
              <View style={styles.emptyText}>
                {searchQuery
                  ? 'No se encontraron perfiles con ese criterio de búsqueda'
                  : 'Presiona el botón + para crear tu primer perfil'}
              </View>
            </Card.Content>
          </Card>
        ) : (
          profileFilter.map((perfil) => (
            <Card key={perfil.id} style={styles.profileListCard} onPress={() => verPerfil(perfil)}>
              <Card.Content>
                <List.Item
                  title={`${perfil.nombre} ${perfil.apellido}`}
                  description={
                    <View>
                      <Text style={styles.listDescription}>{perfil.email}</Text>
                      <Text style={styles.listDescription}>{perfil.telefono}</Text>
                      {perfil.profesion && (
                        <Chip
                          icon="briefcase"
                          style={styles.professionChip}
                          textStyle={styles.chipText}
                        >
                          {perfil.profesion}
                        </Chip>
                      )}
                    </View>
                  }
                  left={() => (
                    <Avatar.Text
                      size={50}
                      label={getInitials(perfil.nombre, perfil.apellido)}
                      style={styles.listAvatar}
                    />
                  )}
                  right={() => (
                    <View style={styles.listActions}>
                      <IconButton
                        icon="pencil"
                        size={20}
                        onPress={() => editarPerfil(perfil)}
                        iconColor="#6200EE"
                      />
                      <IconButton
                        icon="delete"
                        size={20}
                        onPress={() => confirmarEliminacion(perfil)}
                        iconColor="#F44336"
                      />
                    </View>
                  )}
                />
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
 
      {profiles.length > 3 && (
        <Button
          mode="text"
          onPress={limpiarTodo}
          style={styles.clearButton}
          labelStyle={styles.clearButtonText}
        >
          Limpiar Todo
        </Button>
      )}
 
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('CreateProfile')}
        label="Nuevo"
      />
 
      <Portal>
        <Dialog visible={deleteDialogVisible} onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Confirmar Eliminación</Dialog.Title>
          <Dialog.Content>
            <View>
              ¿Estás seguro de que quieres eliminar el perfil de {selectProfile?.nombre} {selectProfile?.apellido}?
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)}>Cancelar</Button>
            <Button
              onPress={() => eliminarPerfil(selectProfile?.id)}
              textColor="#F44336"
            >
              Eliminar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}; //End component
 
export default ProfileList;