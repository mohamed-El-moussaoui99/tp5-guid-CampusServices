import { FlatList, StyleSheet, Text, View } from 'react-native';
import {CarteService} from '../../components/CarteService';
import { services } from '../../data/services';

export default function ListeServices(){
    return(
        <View style={styles.page}>
            <Text style={styles.titre}>les services du campus</Text>
            <FlatList 
                   data={services}
                   keyExtractor={(service)=>service.id}
                   renderItem={({item})=> <CarteService service={item}/>}
                 contentContainerStyle={styles.liste}/>

        </View>
    );
}
const styles = StyleSheet.create({
page: { flex: 1, padding: 16, backgroundColor: '#fff' },
liste: { paddingBottom: 22 },
titre: { fontSize: 21, fontWeight: 'bold', color: '#00235C', marginBottom: 14 },

});