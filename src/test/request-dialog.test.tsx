import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { RequestDialog } from "@/components/RequestDialog";

afterEach(cleanup);

it("opens with the chosen product and lets the visitor change model", () => {
  render(<RequestDialog model="Medium" />);
  fireEvent.click(screen.getByRole("button", { name: /submit a request/i }));
  expect(screen.getByRole("dialog")).toBeVisible();
  expect(screen.getByRole("textbox", { name: "Country" })).toBeRequired();
  expect(screen.getByRole("radio", { name: "Medium" })).toBeChecked();
  fireEvent.click(screen.getByRole("radio", { name: "Fine" }));
  expect(screen.getByRole("radio", { name: "Fine" })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
