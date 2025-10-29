import { render, screen } from "@testing-library/react";
import MovieCard from "../../components/MovieCard";

jest.mock("react-router-dom", () => ({
  Link: ({ to, children }: any) => <a href={to}>{children}</a>,
}));

test("renders detail movie", () => {
  const movie = {
    id: 1197137,
    title: "Black Phone 2",
    release_date: "2025-10-15",
    poster_path: "/evbguUd1BwExQgXMjG9n9AHMQpN.jpg",
  };

  render(<MovieCard movie={movie as any} />);

  expect(screen.getByText("Black Phone 2")).toBeInTheDocument();
  expect(screen.getByText("2025")).toBeInTheDocument();

  const link = screen.getByRole("link");
  expect(link).toHaveAttribute("href", "/movie/1197137");
});
