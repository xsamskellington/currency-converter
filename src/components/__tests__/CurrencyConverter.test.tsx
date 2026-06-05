import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CurrencyConverter from "@/components/CurrencyConverter/CurrencyConverter";

const mockCurrencies = {
  USD: { name: "US Dollar", symbol: "$" },
  EUR: { name: "Euro", symbol: "€" },
  GBP: { name: "British Pound", symbol: "£" },
};

const mockRates = {
  base: "USD",
  date: "2024-01-01",
  rates: { EUR: 0.85, GBP: 0.73, USD: 1 },
};

beforeEach(() => {
  global.fetch = jest.fn((url: string) => {
    if (url.includes("vatcomply.com/currencies")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockCurrencies),
      } as Response);
    }
    if (url.includes("vatcomply.com/rates")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockRates),
      } as Response);
    }
    return Promise.reject(new Error("Unknown URL"));
  }) as jest.Mock;
});

afterEach(() => {
  jest.resetAllMocks();
});

describe("CurrencyConverter", () => {
  it("renders the header and brand name", async () => {
    render(<CurrencyConverter />);
    expect(screen.getByText("Currency Converter")).toBeInTheDocument();
  });

  it("renders amount input with default value of 1", async () => {
    render(<CurrencyConverter />);
    const input = screen.getByLabelText("Amount") as HTMLInputElement;
    expect(input.value).toBe("1");
  });

  it("loads and displays currencies in selects", async () => {
    render(<CurrencyConverter />);
    await waitFor(() => {
      expect(screen.getAllByText("US Dollar").length).toBeGreaterThan(0);
      expect(screen.getAllByText("Euro").length).toBeGreaterThan(0);
    });
  });

  it("displays conversion result after loading", async () => {
    render(<CurrencyConverter />);
    await waitFor(() => {
      expect(screen.getByText(/0\.850000/)).toBeInTheDocument();
    });
  });

  it("does not allow negative amounts", async () => {
    render(<CurrencyConverter />);
    const input = screen.getByLabelText("Amount") as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, "-5");
    expect(parseFloat(input.value)).not.toBeLessThan(0);
  });

  it("swaps from and to currencies when swap button is clicked", async () => {
    render(<CurrencyConverter />);
    await waitFor(() => {
      expect(screen.getAllByText("US Dollar").length).toBeGreaterThan(0);
    });

    const fromSelect = screen.getByLabelText("From currency") as HTMLSelectElement;
    const toSelect = screen.getByLabelText("To currency") as HTMLSelectElement;

    expect(fromSelect.value).toBe("USD");
    expect(toSelect.value).toBe("EUR");

    fireEvent.click(screen.getByLabelText("Swap currencies"));

    expect(fromSelect.value).toBe("EUR");
    expect(toSelect.value).toBe("USD");
  });

  it("shows disclaimer text", async () => {
    render(<CurrencyConverter />);
    expect(screen.getByText(/mid-market rate/i)).toBeInTheDocument();
  });

  it("updates conversion when amount changes", async () => {
    render(<CurrencyConverter />);
    await waitFor(() => {
      expect(screen.getByText(/0\.850000/)).toBeInTheDocument();
    });

    const input = screen.getByLabelText("Amount");
    await userEvent.clear(input);
    await userEvent.type(input, "2");

    await waitFor(() => {
      expect(screen.getByText(/1\.700000/)).toBeInTheDocument();
    });
  });
});
