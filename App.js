import React from "react";
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator } from '@react-navigation/native-stack'
import {PaperProvider} from 'react-native-paper'
import CreateProfile from './src/Screens/Module/CreateProfile'
import ViewProfile from './src/Screens/Views/ViewProfile'
import EditProfile from './src/Screens/Module/EditProfile'
import ProfileList from './src/Screens/Module/ProfileList'


const Stack = createNativeStackNavigator();

export default function App () {
  return(
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ProfileList">
          <Stack.Screen
            name="ProfileList"
            component={ProfileList}
            options={{title: 'Lista'}}
          />
          <Stack.Screen
            name="CreateProfile"
            component={CreateProfile}
            options={{title: 'Crear Perfil'}}
          />
          <Stack.Screen
            name="ViewProfile"
            component={ViewProfile}
            options={{title: 'Ver Perfil'}}
          />
          <Stack.Screen 
            name="EditProfile" 
            component={EditProfile} 
            options={{title: 'Editar Perfil'}}
          />
         
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}