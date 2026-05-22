import Link from "next/link";

export function Footer() {
  return (
    <div className="pt-9 pb-16 md:pb-20 text-center bg-neutral-900 text-white text-xs md:text-sm font-bold">
      <div className="flex justify-center gap-6 md:gap-8 md:flex-row pb-6 md:pb-10">
        <Link
          className="p-1 underline md:no-underline md:hover:underline underline-offset-2"
          href="/legal/terms-and-conditions"
        >
          Terms and Conditions
        </Link>
        <Link
          className="p-1 underline md:no-underline md:hover:underline underline-offset-2"
          href="/legal/privacy-policy"
        >
          Privacy policy
        </Link>
      </div>
      <span>© Copyright 2023. Fibers PTE LTD.</span>
    </div>
  );
}
