import { Expense } from "@/types/expense";
import { StyleSheet, Text, View } from "react-native";
import ExpensesList from "./ExpensesList";
import ExpensesSummary from "./ExpensesSummary";

interface ExpensesOututProps {
  expenses: Expense[];
  periodName: string;
}

const ExpensesOutut = ({ expenses, periodName }: ExpensesOututProps) => {
  let content = <Text style={styles.infoText}>No expenses found</Text>;
  if (expenses.length > 0) {
    content = <ExpensesList expenses={expenses} />;
  }
  return (
    <View style={styles.container}>
      <ExpensesSummary periodName={periodName} expenses={expenses} />
      {content}
    </View>
  );
};

export default ExpensesOutut;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 0,
    flex: 1,
  },
  infoText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 32,
  },
});
