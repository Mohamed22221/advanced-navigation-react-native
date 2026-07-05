import { FlatList, ListRenderItemInfo, StyleSheet } from "react-native";
import ExpenseItem from "./ExpenseItem";
import { Expense } from "@/types/expense";

interface ExpensesListProps {
  expenses: Expense[];
}

const renderItem = ({ item }: ListRenderItemInfo<Expense>) => {
  return <ExpenseItem {...item} />;
};

function ExpensesList({ expenses }: ExpensesListProps) {
  return (
    <FlatList
      data={expenses}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
    />
  );
}

export default ExpensesList;

const styles = StyleSheet.create({});
