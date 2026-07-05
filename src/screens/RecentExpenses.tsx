import ExpensesOutut from "@/components/ExpensesOutput/ExpensesOutut";
import { ExpensesContext } from "@/store/expenses-context";
import { getDateMinusDay } from "@/utils/date";
import { useContext } from "react";

export default function RecentExpenses() {
  const expensesCtx = useContext(ExpensesContext);
  const recentExpenses = expensesCtx?.expenses.filter((expense) => {
    const today = new Date();
    const startDate = getDateMinusDay(today, 7);
    return expense.date >= startDate;
  });

  return (
    <ExpensesOutut expenses={recentExpenses || []} periodName="Last 7 days" />
  );
}
