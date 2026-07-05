import { createContext, useReducer } from "react";
import { Expense } from "@/types/expense";

interface ExpensesContextProps {
  expenses: Expense[];
  addExpense: (expenseData: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
  updateExpense: (id: string, expenseData: Omit<Expense, "id">) => void;
}

export const ExpensesContext = createContext<ExpensesContextProps | null>({
  expenses: [],
  addExpense: ({ description, amount, date }: Omit<Expense, "id">) => {},
  deleteExpense: (id: string) => {},
  updateExpense: (id: string, { description, amount, date }: Omit<Expense, "id">) => {},
});

function expensesReducer(expenses: Expense[], action: any) {
  switch (action.type) {
    case "ADD":
      const id = new Date().toString() + Math.random().toString();
      return [{ id: id, ...action.payload }, ...expenses];
    case "DELETE":
      return expenses.filter(
        (expense: Expense) => expense.id !== action.payload,
      );
    case "UPDATE":
      const updatableExpenseIndex = expenses.findIndex(
        (expense: Expense) => expense.id === action.payload.id,
      );
      const updatableExpense = expenses[updatableExpenseIndex];
      const updatedItem = { ...updatableExpense, ...action.payload.expense };
      const updatedExpenses = [...expenses];
      updatedExpenses[updatableExpenseIndex] = updatedItem;

      return updatedExpenses;
    default:
      return expenses;
  }
}

function ExpensesContextProvider({ children }: { children: React.ReactNode }) {
  const [expensesState, dispatch] = useReducer(expensesReducer, DUMMY_EXPENSES);

  function addExpense(expenseData: Omit<Expense, "id">) {
    dispatch({ type: "ADD", payload: expenseData });
  }
  function deleteExpense(id: string) {
    dispatch({ type: "DELETE", payload: id });
  }

  function updateExpense(id: string, expenseData: Omit<Expense, "id">) {
    dispatch({ type: "UPDATE", payload: { id, expense: expenseData } });
  }

  return (
    <ExpensesContext.Provider
      value={{
        expenses: expensesState,
        deleteExpense: deleteExpense,
        updateExpense: updateExpense,
        addExpense: addExpense,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export default ExpensesContextProvider;

export const DUMMY_EXPENSES = [
  {
    id: "e1",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e2",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e3",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e4",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e5",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e6",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e7",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e8",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e9",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e10",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e11",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e12",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e13",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e14",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e15",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e16",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e17",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e18",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e19",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e20",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e21",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e22",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e23",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e24",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e25",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e26",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e27",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e28",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
  {
    id: "e29",
    description: "Groceries",
    amount: 59.99,
    date: new Date("2026-06-18"),
  },
  {
    id: "e30",
    description: "Fuel",
    amount: 23.45,
    date: new Date("2026-06-19"),
  },
  {
    id: "e31",
    description: "Dinner",
    amount: 45.0,
    date: new Date("2026-06-20"),
  },
  {
    id: "e32",
    description: "Rent",
    amount: 1200.0,
    date: new Date("2026-06-21"),
  },
];
