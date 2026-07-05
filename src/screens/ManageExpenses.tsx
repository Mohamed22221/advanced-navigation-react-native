import { RootStackParamList } from "@/components/ExpensesOutput/ExpenseItem";
import Button from "@/components/UI/Button";
import IconButton from "@/components/UI/IconButton";
import { GlobalStyles } from "@/constants/theme";
import { ExpensesContext } from "@/store/expenses-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useContext, useLayoutEffect } from "react";
import { StyleSheet, View } from "react-native";
interface ManageExpensesProps {
  route: any;
  navigation: NativeStackNavigationProp<RootStackParamList>;
}
export default function ManageExpenses({
  route,
  navigation,
}: ManageExpensesProps) {
  const EditExpenseId = route.params?.expenseId;
  const isEditing = !!EditExpenseId;
  const expensesCtx = useContext(ExpensesContext);
  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [navigation, isEditing]);

  function deleteExpenseHandler() {
    expensesCtx?.deleteExpense(EditExpenseId);
    navigation.goBack();
  }
  function cancelHandler() {
    navigation.goBack();
  }
  function confirmHandler() {
    if (isEditing) {
      expensesCtx?.updateExpense(EditExpenseId, {
        amount: 100,
        date: new Date(),
        description: "Test",
      });
    } else {
      expensesCtx?.addExpense({
        amount: 100,
        date: new Date(),
        description: "Test TEST",
      });
    }
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <View style={styles.buttons}>
        <Button onPress={cancelHandler} mode="flat" style={styles.button}>
          Cancel
        </Button>
        <Button onPress={confirmHandler} style={styles.button}>
          {isEditing ? "Update" : "Add"}
        </Button>
      </View>
      {isEditing && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="trash"
            size={36}
            color={GlobalStyles.colors.error500}
            onPress={deleteExpenseHandler}
          />
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    marginHorizontal: 16,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    margin: 6,
  },
  button: {
    minWidth: 120,
    marginHorizontal: 8,
  },
});
