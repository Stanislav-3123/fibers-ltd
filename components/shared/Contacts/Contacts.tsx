import { ContactForm } from "./ContactForm";

export function Contacts() {
  return (
    <div className="container mx-auto max-w-7xl pt-12 lg:pt-20 pb-28 lg:pb-36 px-8">
      <div
        id="contacts"
        className="flex flex-col gap-5 lg:gap-10 pt-12 pb-16 lg:pb-24 text-center"
      >
        <h2 className="text-[30px] lg:text-[42px] leading-tight font-bold">
          Our contacts
        </h2>
        <p className="font-[Arial] text-xl lg:text-2xl lg:leading-normal font-light">
          Feel free to write us.
          <br />
          We really love to communicate with our clients.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 mx-5">
          <div className="lg:w-[420px] flex flex-col gap-12 lg:gap-10 ml-auto font-[Arial] font-light text-center lg:text-start">
            <div className="flex flex-col gap-3 lg:gap-2">
              <a
                href="tel:+35799930263"
                className="lg:self-start text-xl lg:text-3xl leading-normal underline md:no-underline hover:underline"
              >
                +35799 930263
              </a>
              <a
                href="mailto:info@fibersltd.com"
                className="lg:self-start text-xl lg:text-3xl leading-normal underline md:no-underline hover:underline"
              >
                info@fibersltd.com
              </a>
            </div>
            <div>
              <address className="text-sm lg:text-lg not-italic">
                176 Joo Chiat Road #02-02, Singapore (427447)
              </address>
              <p className="pt-2">Registration number: 201922390D</p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
