"use client";
import { FormEvent, useState } from "react";
import Modal from "react-responsive-modal";

export function SendCV() {
  const [isOpen, setOpen] = useState(false);
  const [isSubmited, setSubmited] = useState(false);

  const inputStyles =
    "h-[50px] md:h-[60px] px-4 md:px-5 border border-[#c9c9c9] rounded-md outline-none";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmited(true);
  }

  return (
    <>
      <button
        className="mx-auto border-[3px] border-black px-8 md:px-16 py-4 font-bold transition-shadow duration-300 hover:shadow-xl"
        onClick={() => setOpen(true)}
      >
        Send CV
      </button>
      <Modal
        classNames={{
          modalContainer: "overflow-hidden md:overflow-y-auto",
          modal:
            "m-0 w-screen h-screen sm:m-[1.2em] sm:w-auto sm:h-auto md:p-10",
        }}
        open={isOpen}
        onClose={() => setOpen(false)}
        center
      >
        <div className="pt-12 sm:pt-0 sm:min-w-[420px]">
          <h2 className="text-center text-[28px] md:text-[32px] lg:text-4xl font-bold lg:pb-3">
            Join our team
          </h2>
          <p className="text-center text-sm md:text-base font-light">
            Just type your contacts
          </p>
          {isSubmited ? (
            <div className="p-5 mt-6 text-center text-white font-light bg-[#62c584] md:text-lg">
              Thanks! Your message was sent!
            </div>
          ) : (
            <form
              className="flex flex-col gap-5 pt-6 md:gap-6"
              onSubmit={onSubmit}
            >
              <div className="flex flex-col gap-2">
                <label className="font-light" htmlFor="cv">
                  Upload your CV
                </label>
                <input
                  className="file:h-10 file:px-5 file:mr-4 file:bg-black file:text-white file:rounded-md file:border-none"
                  type="file"
                  name="cv"
                  required
                />
              </div>
              <input
                className={inputStyles}
                type="text"
                name="name"
                placeholder="Name"
                required
              />
              <input
                className={inputStyles}
                type="email"
                name="email"
                placeholder="E-mail"
                required
              />
              <button
                className="h-[50px] md:h-[54px] px-8 md:px-16 font-bold text-white bg-black rounded-md"
                type="submit"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </Modal>
    </>
  );
}
