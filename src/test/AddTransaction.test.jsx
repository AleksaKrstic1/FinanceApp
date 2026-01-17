// src/test/AddTransaction.test.jsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddTransaction from "../pages/AddTransaction";
import { FinanceProvider } from "../context/FinanceContext";
import { ToastContainer } from "react-toastify";

describe("AddTransaction Component", () => {
  test("renders AddTransaction form", () => {
    render(
      <FinanceProvider>
        <AddTransaction />
        <ToastContainer />
      </FinanceProvider>
    );

    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Type/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add Transaction/i })).toBeInTheDocument();
  });

  test("adds a transaction correctly and shows toast", () => {
    render(
      <FinanceProvider>
        <AddTransaction />
        <ToastContainer />
      </FinanceProvider>
    );

    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Salary" } });
    fireEvent.change(screen.getByLabelText(/Amount/i), { target: { value: "1000" } });
    fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: "income" } });

    fireEvent.click(screen.getByRole("button", { name: /Add Transaction/i }));

    // Inputs reset
    expect(screen.getByLabelText(/Description/i).value).toBe("");
    expect(screen.getByLabelText(/Amount/i).value).toBe("");

    // Toast appears
    expect(screen.getByText(/Transaction added!/i)).toBeInTheDocument();
  });

  test("shows error toast when fields are empty", () => {
    render(
      <FinanceProvider>
        <AddTransaction />
        <ToastContainer />
      </FinanceProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Add Transaction/i }));

    expect(screen.getByText(/Please fill in all fields/i)).toBeInTheDocument();
  });
});
