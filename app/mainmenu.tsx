import { Link, router } from "expo-router"; // Asegúrate de importar 'router'
import { useContext } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from "react-native"; // Asegúrate de importar 'Pressable'
import { MyContext } from "./Context";

export default function Index()
{
    // Obtenemos los datos y la función para limpiarlos del contexto
    const {loginData, setLoginData}=useContext(MyContext); 
    
    // Función para cerrar sesión
    const onLogout = () => {
        // 1. Limpia los datos del Context (simulando cerrar sesión)
        setLoginData(null); 
        // 2. Redirige al usuario a la pantalla de inicio (login)
        router.replace('/'); 
    }

    // Verificamos si los datos de login existen antes de renderizar
    if (!loginData) {
        return (
            <View style={styles.container}>
                <Text style={styles.welcomeText}>Cargando datos del perfil...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            
            {/* ----------------- SECCIÓN DE PERFIL ----------------- */}
            <View style={styles.profileContainer}>
                
                {/* Botón de Cerrar Sesión */}
                <Pressable style={styles.logoutButton} onPress={onLogout}>
                    <Text style={styles.logoutText}>Cerrar Sesión</Text>
                </Pressable>

                <Text style={styles.welcomeText}>
                    ¡Bienvenido, {loginData.firstname} {loginData.lastname}!
                </Text>
                
                {/* Imagen de Perfil (PFP) */}
                <Image 
                    style={styles.pfp_image}
                    source={{uri: loginData.pfp_url}} 
                    accessibilityLabel="Imagen de perfil del usuario"
                />
                
                <Text style={styles.usernameText}>{loginData.username}</Text>

                {/* ----------------- DETALLE DE DATOS ----------------- */}
                <View style={styles.dataList}>
                    
                    {/* ID */}
                    <Text style={styles.dataLabel}>ID:</Text>
                    <Text style={styles.dataValue}>{loginData.id}</Text>

                    {/* Email */}
                    <Text style={styles.dataLabel}>Email:</Text>
                    <Text style={styles.dataValue}>{loginData.email}</Text>

                    {/* Créditos */}
                    <Text style={styles.dataLabel}>Créditos:</Text>
                    <Text style={styles.dataValue}>{loginData.credits}</Text>

                    {/* Experiencia (XP) */}
                    <Text style={styles.dataLabel}>Experiencia (XP):</Text>
                    <Text style={styles.dataValue}>{loginData.xp}</Text>

                    {/* PFP URL (Se incluye por requisito, aunque ya se usa la imagen) */}
                    <Text style={styles.dataLabel}>PFP URL:</Text>
                    <Text style={styles.dataValue}>{loginData.pfp_url}</Text>
                    
                </View>
            </View> 
            
            {/* ----------------- FOOTER (Link a Créditos) ----------------- */}
            <View style={styles.footer}>
                <Link href="/credits">
                    <Text style={{color: 'blue', fontWeight: 'bold'}}>Ver Créditos</Text>
                </Link>
            </View> 
        </View>
    )
}

const styles=StyleSheet.create({
    container:{
        flex: 1,
        paddingHorizontal: 20, 
        paddingTop: 50, 
        backgroundColor: '#fff',
    },
    profileContainer:{ 
        alignItems: "center", 
        marginBottom: 20,
        backgroundColor: "#F7F7F7", 
        padding: 15,
        borderRadius: 10,
        width: '100%',
    },
    welcomeText:{
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    usernameText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#555',
        textAlign: 'center',
        marginBottom: 20,
    },
    pfp_image:{
        width: 120, 
        height: 120,
        borderRadius: 60, 
        marginBottom: 20,
        borderWidth: 3,
        borderColor: '#E0A75E', 
    },
    dataList: {
        width: '100%',
        paddingHorizontal: 10,
    },
    dataLabel: {
        fontWeight: 'bold',
        marginTop: 8,
        fontSize: 14,
        color: '#333',
    },
    dataValue: {
        fontSize: 16,
        color: '#000',
        marginBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        paddingBottom: 2,
    },
    footer:{
        position:"absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor:"#E0E0E0", 
        padding: 15,
        alignItems: 'center',
    },
    logoutButton: {
        backgroundColor: '#DC3545', // Color rojo (peligro/salir)
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 5,
        marginBottom: 20, 
        alignSelf: 'flex-end', // Alineado a la derecha de profileContainer
    },
    logoutText: {
        color: 'white',
        fontWeight: 'bold',
    },
});