"use client";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [isSubmited, setSubmited] = useState(false);

  const inputStyles =
    "px-5 border border-secondary placeholder:text-neutral-500 focus:outline-none focus:placeholder:text-white";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmited(true);
  }

  return (
    <form className="lg:w-[460px] flex flex-col gap-6" onSubmit={onSubmit}>
      <input
        className={`h-[60px] ${inputStyles}`}
        name="email"
        type="email"
        placeholder="Your E-mail"
        autoComplete="on"
        required
      />
      <input
        className={`h-[60px] ${inputStyles}`}
        name="fullname"
        type="text"
        placeholder="Your Full Name"
        autoComplete="on"
        required
      />
      <textarea
        className={`pt-4 ${inputStyles}`}
        name="comment"
        placeholder="Your comments"
        rows={3}
        required
      />
      {isSubmited && (
        <div className="p-5 text-center text-white font-light bg-[#62c584] md:text-lg">
          Thanks! Your message was sent!
        </div>
      )}
      <button
        className="lg:self-start h-[60px] mt-2 px-16 rounded-[30px] bg-gray-500 text-white font-bold transition-colors hover:bg-gray-600"
        type="submit"
      >
        Send
      </button>
    </form>
  );
}
