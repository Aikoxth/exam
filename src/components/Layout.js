import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Layout({ children, theme, setTheme }) {
  return (
    <div>
      <header
        style={{
          padding: 20,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <nav>
          <Link href="/">Home</Link> | <Link href="/favorites">Favorites</Link>
        </nav>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </header>
      <main>{children}</main>
    </div>
  );
}
