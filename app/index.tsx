import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Button, Text, TextInput, View, FlatList,  StyleSheet,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
   const [todo, setTodo] = useState<string>("");
  const [list, setList] = useState<string[]>([]);

    const simpanData = async (data: string[]) => {
    await AsyncStorage.setItem("todos", JSON.stringify(data));
  };

   const ambilData = async () => {
    const data = await AsyncStorage.getItem("todos");
    if (data) setList(JSON.parse(data));
  };

 const tambahTodo = () => {
    if (!todo.trim()) return;
    const baru = [...list, todo];
    setList(baru);
    simpanData(baru);
    setTodo("");
  };

  const hapus = async () => {
    await AsyncStorage.removeItem("todos");
    setList([]);
  };




  useEffect(() => {
    ambilData();
  }, []);



  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.judul}>TODO LIST</Text>

        <TextInput style={styles.input} placeholder="Masukkan" value={todo} onChangeText={setTodo}/>




       <Button title="Tambah" color="#3fa796" onPress={tambahTodo} />


      <View style={{ marginTop: 10 }}>
        <Button title="Hapus" color="#1e6f5c" onPress={hapus} />
      </View>

      <FlatList data={list}keyExtractor={(_, i) => i.toString()} renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item}</Text>
          </View>
        )}/>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: "#f2fbf9",
  },

  judul: {
    fontSize: 25,
    fontWeight: "600",
    marginBottom: 14,
    color: "#222",
    paddingRight: 28,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#fff",
    marginBottom: 12,
  },

  item: {
    backgroundColor: "#ffffff",
    padding: 12,
    marginTop: 8,
    borderRadius: 6,

   
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2, 
  },
});

