// src/test/FinanceContext.test.jsx
import React, { useContext } from "react";
import { renderHook, act } from "@testing-library/react-hooks";
import { FinanceContext, FinanceProvider } from "../context/FinanceContext";

describe("FinanceContext", () => {
  test("adds transaction correctly", () => {
    const wrapper = ({ children }) => <FinanceProvider>{children}</FinanceProvider>;

    const { result } = renderHook(() => useContext(FinanceContext), { wrapper });

    act(() => {
      result.current.addTransaction({ id: 1, description: "Salary", amount: 1000, type: "income" });
    });

    expect(result.current.transactions).toHaveLength(1);
    expect(result.current.transactions[0]).toEqual({
      id: 1,
      description: "Salary",
      amount: 1000,
      type: "income",
    });
  });
});
