import TypeWriter from "react-native-typewriter";
import { useEffect, useState } from "react";
import { ScrollView, View, Text } from "react-native";
import {
    Appbar,
    Button,
    Dialog,
    Portal,
    TextInput,
    List,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Student = {
    id: string;
    nis: string;
    name: string;
    className: string;
    major: string;
};

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [visible, setVisible] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [nis, setNis] = useState("");
    const [name, setName] = useState("");
    const [className, setClassName] = useState("");
    const [major, setMajor] = useState("");
    const [typing, setTyping] = useState(1);

    useEffect(() => {
        loadStudents();
    }, []);

    async function loadStudents() {
        const data = await AsyncStorage.getItem("students");
        if (data) setStudents(JSON.parse(data));
    }

    async function saveStudents(data: Student[]) {
        setStudents(data);
        await AsyncStorage.setItem("students", JSON.stringify(data));
    }

    async function saveStudent() {
        if (!nis || !name || !className || !major) return;

        let updated: Student[];

        if (editId) {
            updated = students.map((s) =>
                s.id === editId ? { ...s, nis, name, className, major } : s
            );
        } else {
            updated = [
                ...students,
                {
                    id: Math.random().toString(),
                    nis,
                    name,
                    className,
                    major,
                },
            ];
        }

        await saveStudents(updated);
        reset();
    }

    function reset() {
        setVisible(false);
        setEditId(null);
        setNis("");
        setName("");
        setClassName("");
        setMajor("");
    }

    async function deleteStudent(id: string) {
        const updated = students.filter((s) => s.id !== id);
        await saveStudents(updated);
    }

    
  useEffect(() => {
    const interval = setInterval(() => {
      setTyping((prev) => (prev === 1 ? -1 : 1));
    }, 4000); // waktu sebelum hapus / ketik ulang

    return () => clearInterval(interval);
  }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F9FF" }}>
             <Appbar.Header style={{ backgroundColor: "#000000" }}>
  <View
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      alignItems: "center",
    }}
  >
    <TypeWriter typing={1} minDelay={50} maxDelay={100}>
      <Text style={{ fontSize: 22, fontWeight: "bold", color: "white" }}>
        Isi datanya dulu Boyy....
      </Text>
    </TypeWriter>
  </View>
</Appbar.Header>


            

            {/* BRAND */}
            <View
                style={{
                    backgroundColor: "#000000",
                    alignItems: "center",
                    paddingVertical: 6,
                }}
            >
                 
            </View>

            {/* CONTENT */}
            <View style={{ padding: 16, flex: 1 }}>
                <Button
                    mode="contained"
                    buttonColor="#000000"
                    onPress={() => setVisible(true)}
                >
                    Tambah Siswa
                </Button>

                <ScrollView style={{ marginTop: 16 }}>
                    {students.map((s) => (
                     <View
    key={s.id}
    style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#E3F2FD",
    }}
>
    <List.Item
        title={`${s.name} (NIS: ${s.nis})`}
        titleStyle={{ color: "#1565C0", fontWeight: "bold" }}
        description={`Kelas: ${s.className} | Jurusan: ${s.major}`}
        descriptionStyle={{ color: "#1565C0" }}
    />

    <View
        style={{
            flexDirection: "row",
            justifyContent: "flex-end",
            gap: 8,
            marginTop: 8,
        }}
    >
        <Button
            mode="outlined"
            textColor="#1565C0"
            style={{ borderColor: "#1565C0" }}
            onPress={() => {
                setEditId(s.id);
                setNis(s.nis);
                setName(s.name);
                setClassName(s.className);
                setMajor(s.major);
                setVisible(true);
            }}
        >
            Edit
        </Button>

        <Button
            mode="outlined"
            textColor="#D32F2F"
            style={{ borderColor: "#D32F2F" }}
            onPress={() => deleteStudent(s.id)}
        >
            Hapus
        </Button>
    </View>
</View>

                    ))}
                </ScrollView>
            </View>

             <Portal  >
                <Dialog visible={visible} onDismiss={reset} >
                    <Dialog.Title style={{fontWeight: "bold", textAlign:"center", color: "black"}}>Data Siswa</Dialog.Title>
                    <Dialog.Content >
                        <TextInput
                            label="NIS"
                            mode="outlined"
                            value={nis}
                            onChangeText={setNis}
                        />
                        <TextInput
                            label="Nama"
                            mode="outlined"
                            value={name}
                            onChangeText={setName}
                        />
                        <TextInput
                            label="Kelas"
                            mode="outlined"
                            value={className}
                            onChangeText={setClassName}
                        />
                        <TextInput
                            label="Jurusan"
                            mode="outlined"
                            value={major}
                            onChangeText={setMajor}
                        />
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button onPress={reset}>Batal</Button>
                        <Button onPress={saveStudent} >Simpan</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </SafeAreaView>
    );
}
