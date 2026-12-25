import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { addOffset, relative } from "./date-planner";
import { DecisionPath } from "./decision-path";
import { FillBuilder } from "./fill-builder";
import { QuizSet } from "./quiz-set";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const day = (s: string) => new Date(`${s}T00:00:00Z`);

describe("date planner offsets", () => {
  it("keeps month ends and leap days inside the month", () => {
    expect(iso(addOffset(day("2027-01-31"), { months: 1 }))).toBe("2027-02-28");
    expect(iso(addOffset(day("2028-02-29"), { years: -1 }))).toBe("2027-02-28");
    expect(iso(addOffset(day("2026-12-23"), { months: 24 }))).toBe("2028-12-23");
    expect(iso(addOffset(day("2026-12-23"), { years: -10 }))).toBe("2016-12-23");
    expect(iso(addOffset(day("2026-12-31"), { days: 1 }))).toBe("2027-01-01");
  });
});

describe("date planner wording", () => {
  const now = new Date(2026, 11, 23);
  it.each([
    ["2026-12-23", "today"],
    ["2026-12-24", "in 1 day"],
    ["2026-12-13", "10 days ago"],
    ["2027-12-23", "in 12 months"],
    ["2016-12-23", "10 years ago"],
  ])("%s reads %s", (d, text) => {
    expect(relative(day(d), now).text).toBe(text);
  });
});

describe("decision path", () => {
  it("walks from the first question to a result", () => {
    render(
      <DecisionPath
        start="q1"
        questions={{ q1: { question: "First?", options: [{ label: "Yes", next: "q2" }] }, q2: { question: "Second?", options: [{ label: "No", next: "r1" }] } }}
        results={{ r1: { title: "Do this", summary: "Because of the rule." } }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /yes/i }));
    fireEvent.click(screen.getByRole("button", { name: /^no/i }));
    expect(screen.getByText("Do this")).toBeTruthy();
  });
});

describe("fill builder", () => {
  it("shows placeholders until a field is filled", () => {
    render(<FillBuilder fields={[{ id: "grid", label: "Grid", placeholder: "location" }]} output={["Line 1: {grid}"]} />);
    expect(screen.getByText("Line 1: [location]")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/grid/i), { target: { value: "TEST 123" } });
    expect(screen.getByText("Line 1: TEST 123")).toBeTruthy();
  });
});

describe("quiz set", () => {
  it("explains the rule after an answer", () => {
    render(<QuizSet questions={[{ q: "Pick", options: ["Wrong", "Right"], answer: 1, why: "The rule says so." }]} />);
    fireEvent.click(screen.getByText("Right"));
    expect(document.body.textContent).toContain("The rule says so.");
  });
});
