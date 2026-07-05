import ExpensesOutut from "@/components/ExpensesOutput/ExpensesOutut";
import { ExpensesContext } from "@/store/expenses-context";
import { useContext } from "react";

export default function AllExpenses() {
  const expensesCtx = useContext(ExpensesContext);
  return (
    <ExpensesOutut
      expenses={expensesCtx?.expenses || []}
      periodName="Total Expenses"
    />
  );
}
