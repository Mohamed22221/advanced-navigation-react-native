import { StyleSheet, View } from "react-native";
import ExpensesList from "./ExpensesList";
import ExpensesSummary from "./ExpensesSummary";

const ExpensesOutut = ({ expenses, periodText, fallbackText }: any) => {
  return (
    <View>
      <ExpensesSummary />
      <ExpensesList expenses={expenses} />
    </View>
  );
};

export default ExpensesOutut;

const styles = StyleSheet.create({});
