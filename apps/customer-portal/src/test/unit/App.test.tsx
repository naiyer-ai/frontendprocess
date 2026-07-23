import {render, screen} from "@testing-library/react"
import {userEvent} from "@testing-library/user-event"
import App from "../../App"

describe("App", () => {
  it("renders a button", async () => {
    window.alert = jest.fn(); // Mock the alert function
    render(<App />);
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(window.alert).toHaveBeenCalled();
  });
});