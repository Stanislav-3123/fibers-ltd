import type { PropsWithChildren } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

type LayoutProps = PropsWithChildren & {
  hasHeaderBG?: boolean;
  hasContactsForm?: boolean;
};

export function Layout({
  children,
  hasHeaderBG = false,
  hasContactsForm = true,
}: LayoutProps) {
  return (
    <div className="relative">
      <Header hasBG={hasHeaderBG} navToMain={!hasContactsForm} />
      {children}
      <Footer />
    </div>
  );
}
