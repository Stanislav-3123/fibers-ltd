import Link from "next/link";

type HeaderLinkProps = {
  title: string;
  href: string;
  onClick?: () => void;
};

export function HeaderLink({ title, href, onClick }: HeaderLinkProps) {
  return (
    <li className="px-4 font-bold">
      <Link href={href} onClick={onClick}>
        {title}
      </Link>
    </li>
  );
}
