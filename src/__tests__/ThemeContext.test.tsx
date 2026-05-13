import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ThemeProvider, useTheme } from "@/context/ThemeContext"

function TestComponent() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button data-testid="toggle" onClick={toggleTheme}>
        Toggle
      </button>
    </div>
  )
}

function renderWithProvider() {
  return render(
    <ThemeProvider>
      <TestComponent />
    </ThemeProvider>
  )
}

describe("ThemeContext", () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove("light")
  })

  it("starts with dark theme by default", () => {
    renderWithProvider()
    expect(screen.getByTestId("theme")).toHaveTextContent("dark")
  })

  it("toggles between dark and light", async () => {
    renderWithProvider()
    const user = userEvent.setup()
    const button = screen.getByTestId("toggle")

    await user.click(button)
    expect(screen.getByTestId("theme")).toHaveTextContent("light")
    expect(localStorage.getItem("theme")).toBe("light")

    await user.click(button)
    expect(screen.getByTestId("theme")).toHaveTextContent("dark")
    expect(localStorage.getItem("theme")).toBe("dark")
  })
})
