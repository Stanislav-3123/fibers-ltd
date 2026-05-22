import Link from "next/link";
import { HeaderLink } from "./HeaderLink";

type HeaderNavigationProps = {
  direction?: "vertical" | "horizontal";
  className?: string;
  navToMain?: boolean;
  onNavigate?: () => void;
};

export function HeaderNavigation({
  direction = "horizontal",
  className = "",
  navToMain = false,
  onNavigate = () => {},
}: HeaderNavigationProps) {
  const contactStyles =
    "py-2.5 px-8 bg-accent text-sm font-bold rounded-md transition-colors duration-200 hover:bg-white hover:text-accent";

  return (
    <nav
      className={`flex items-center ${
        direction === "vertical" ? "gap-12" : "gap-6"
      } ${className}`}
    >
      <ul
        className={`flex ${
          direction === "vertical" && "flex-col gap-5 items-center"
        }`}
      >
        <HeaderLink title="About us" href="/about-us" onClick={onNavigate} />
        <HeaderLink
          title="Our Services"
          href="/services"
          onClick={onNavigate}
        />
        <HeaderLink title="Vacancies" href="/vacancies" onClick={onNavigate} />
      </ul>
      {navToMain ? (
        <Link href="/#contacts" className={contactStyles} onClick={onNavigate}>
          Contacts
        </Link>
      ) : (
        <button
          className={contactStyles}
          onClick={() => {
            document
              .getElementById("contacts")
              ?.scrollIntoView({ behavior: "smooth" });
            onNavigate();
          }}
        >
          Contacts
        </button>
      )}
    </nav>
  );
}
