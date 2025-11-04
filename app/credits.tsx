import { StyleSheet, Text, View } from "react-native";

export default function Index()
{

	return (
		<View style={styles.container}>
			<Text>Equipo [IBN]</Text>
			<Text>Isac Estrada Tableros</Text>
			<Text>Alberto Jair Nava Rodríguez</Text>
			<Text>Brandon López Hernández</Text>
		</View>
	)
}

const styles=StyleSheet.create({
	container:{
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	}
});


