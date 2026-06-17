import { FlatList, StyleSheet, Text } from "react-native";

function ExpensesList({ expenses }: any) {
  return (
    <FlatList
      data={expenses}
      renderItem={({ item }) => <Text>{item.description}</Text>}
      keyExtractor={(item) => item.id}
    />
  );
}

export default ExpensesList;

const styles = StyleSheet.create({});
