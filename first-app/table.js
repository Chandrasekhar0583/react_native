import { ScrollView, View, StyleSheet, Image, Text, FlatList } from "react-native";
import { Table, Row, Rows ,Col, TableWrapper,Cell} from "react-native-table-component";
export default function Table1() {
  const header = ["S.NO", "NAME", "ROLL", "COLLEGE", "BRANCH"];
  const header2 = [ "NAME", "COLLEGE", "AGE"];
  const data = [
    ["1", "CHANDRA SEKHAR", "22A91A0583", "AEC", "CSE"],
    ["2", "KOTHA VENKAT", "22A91A0579", "AEC", "CSE"],
    ["3", "SIVA RAMA RAJ", "22A91A0584", "AEC", "CSE"],
    ["4", "SURAJ BHAI", "22A91A0475", "AEC", "IT"],
    ["5", "TEJA MAYA", "22A91A0583", "AEC", "IT"],
    ["6", "SANJAY BANDARU", "22A91A05K9", "AEC", "CSE"],
  ]

  return (
    <View style={styles.container}>
      {/* <Table style={styles.table}>
        <Row data={header} flexArr={[1,2.5,1.9,1.2,1.2]} style={styles.rowh1} textStyle={styles.text1} />
        {data.map((item, index) => {
          return(
          <Row key={index}  flexArr={[1,2.5,1.9,1.2,1.2]} data={item} style={[index % 2 === 0 ? styles.even : styles.odd]} textStyle={styles.text2} />
          );
        })}
      </Table> */}
      <Table style={styles.table}>
       <TableWrapper style={{flexDirection:"row",width:"100%",height:"200px"}}>
        <Cell data={"Name"} style={{width:"25%"}} textStyle={styles.rowc}></Cell>
          <TableWrapper style={{flexDirection:"column",width:"50%"}}>
        <Cell data={"College"} style={{width:"50%",}} textStyle={[styles.rowc,{textAlign:"center"}]}> </Cell>
          <TableWrapper style={{flexDirection:"row",width:"100%"}}>
        <Cell data={"Aec"} style={{width:"50%"}} textStyle={styles.rowc}></Cell>
        <Cell data={"Aec"} style={{width:"50%"}}  textStyle={styles.rowc}></Cell>

          </TableWrapper>
          </TableWrapper>
       
        <Cell data={"Age"} style={{width:"25%"}} textStyle={styles.rowc}></Cell>
       </TableWrapper>
      </Table>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"

  },
  table: {
    width: "90%",
    
    backgroundColor:"red"
  },
  rowh1: {
    width: "100%",
    backgroundColor: "rgba(5, 83, 138, 0.81)"
  },
  rowh: {
    width: "100%",
  },
  rowc:{
    
    fontSize:12,
    
  },
  rowd:{
    width:"30%",
    height:"15px",
    fontSize:10,
  },
  even: {
    backgroundColor: "rgb(199, 204, 210)",
  },
  odd: {
    backgroundColor: "rgb(114, 132, 153)",
  },
  text1: {
    fontSize: 9,
    fontWeight: 700,
    borderWidth: 1,
    textAlign:"center",
    color:"white", 
  },
  text2: {
    textAlign:"center",
    fontSize: 12,
    fontWeight: 300,
    borderWidth: 1,
  }
})