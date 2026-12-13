import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RequestDialog } from "@/components/RequestDialog";
import { sendProductRequest } from "@/lib/send-product-request";

vi.mock("@/lib/send-product-request", () => ({ sendProductRequest: vi.fn() }));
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

it("submits the selected product and only confirms after the server accepts it", async () => {
  vi.mocked(sendProductRequest)
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true });
  render(<RequestDialog model="Medium" />);
  fireEvent.click(screen.getByRole("button", { name: /submit a request/i }));
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Test Visitor" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "visitor@example.com" } });
  fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Germany" } });
  fireEvent.click(screen.getByRole("button", { name: /submit my request/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent("info@otopolish.com");
  expect(screen.getByLabelText("Full name")).toHaveValue("Test Visitor");
  expect(sendProductRequest).toHaveBeenCalledWith({
    data: { fullName: "Test Visitor", email: "visitor@example.com", country: "Germany", phone: "", model: "Medium", notes: "" },
  });
  fireEvent.click(screen.getByRole("button", { name: /submit my request/i }));
  expect(await screen.findByRole("status")).toHaveTextContent("received your request");
});
