import { ScrollView, View, StyleSheet, Image, Text, FlatList } from "react-native";
import { Table, Row, Rows ,Col, TableWrapper,Cell} from "react-native-table-component";
// scroolview profiles
export default function Profiles() {
  const data = [
    {
      name: "VENKAT",
      roll: "22A91A0579",
      college: "AEC",
      branch: "CSE",
      city: "KAKINADA",
    },
    {
      name: "SURYA",
      roll: "22A91A04G5",
      college: "AEC",
      branch: "ECE",
      city: "KAKINADA",
    },
    {
      name: "HEMANTH",
      roll: "22A91A05A0",
      college: "AEC",
      branch: "CSE",
      city: "VIZAYANAGARAM",
    },
    {
      name: "SIVA RAMA RAJU",
      roll: "22A91A0584",
      college: "AEC",
      branch: "CSE",
      city: "KAKINADA",
    },
    {
      name: "SANJAY",
      roll: "22A91A05K9",
      college: "AEC",
      branch: "CSE",
      city: "KAKINADA",
    },
    {
      name: "TEJA",
      roll: "22A91A1275",
      college: "IT",
      branch: "CSE",
      city: "RAYAVARAM",
    },
    {
      name: "SURAJ",
      roll: "22A91A1285",
      college: "AEC",
      branch: "IT",
      city: "KAKINADA",
    },
    {
      name: "CHANDU",
      roll: "22A91A0583",
      college: "AEC",
      branch: "CSE",
      city: "KAKINADA",
    },
  ];

  return (
    <View style={styles.main}>
      <FlatList
        data={data}
        horizontal
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.box}>
            <View style={styles.imgbox}>
              <Image
                style={styles.img}
                source={{
                  uri: "https://cdn3.vectorstock.com/i/1000x1000/51/87/student-avatar-user-profile-icon-vector-47025187.jpg",
                }}
              />
            </View>
            <View style={styles.textbox}>
              <Text style={styles.text}>NAME      : {item.name}</Text>
              <Text style={styles.text}>ROLL       : {item.roll}</Text>
              <Text style={styles.text}>COLLEGE : {item.college}</Text>
              <Text style={styles.text}>BRANCH  : {item.branch}</Text>
              <Text style={styles.text}>CITY       : {item.city}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  img: {
    height: "122%",
    width: "110%",
  },
  textbox: {
    height: 230,
    width: 300,
    display: "flex",
    alignItems: "flex-start",
    paddingLeft: 45,
    rowGap: 10,
  },
  list: {
    paddingTop: "22%",
  },
  imgbox: {
    height: 100,
    width: 100,
    position: "relative",
    zIndex: 1,
    top: "-13%",
    borderRadius: 50,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  main: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    columnGap: "100px",
    paddingTop: 20,
    overflow: "visible",
    backgroundColor: " #D5DBDB",
  },
  box: {
    height: 350,
    width: 300,
    borderWidth: 4,
    borderColor: "#34495E",
    borderRadius: 30,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    margin: 27,
    backgroundColor: "rgb(62, 84, 107)",
    boxShadow:"2px 2px 2px rgb(177, 207, 239)"
  },
  text: {
    fontSize: 20,
    color: "#ECF0F1",
  },
});
