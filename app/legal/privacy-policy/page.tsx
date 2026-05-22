import type { Metadata } from "next";
import { Layout } from "@/components/shared";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  const titleStyles =
    "mx-auto pb-4 md:pb-6 uppercase font-bold text-xl md:text-2xl";
  const paragraphStyles = "pb-2 lg:text-lg text-justify";
  const listItemStyles =
    "pb-2 lg:text-lg text-justify list-item list-disc list-inside";

  return (
    <Layout hasHeaderBG={true} hasContactsForm={false}>
      <div className="mx-auto container max-w-3xl xl:max-w-4xl pt-16 md:pt-24 px-8 pb-24 md:pb-36 flex flex-col gap-6 md:gap-12">
        <div className="flex flex-col">
          <h2 className={titleStyles}>Privacy Policy</h2>
          <p className={paragraphStyles}>
            The purpose of this document (the “Data Protection Policy”) is to
            inform you of how we manage Personal Data which is subject to
            Singapore’s Personal Data Protection Act 2012 (No. 26 of 2012) as
            may be changed from time to time (the “Act”). Please read this Data
            Protection Policy (Privacy Policy) so that you know and understand
            the purposes for which we collect, use and disclose your Personal
            Data.
          </p>
          <p className={paragraphStyles}>
            We, FIBERS PTE LTD, a company incorporated under the laws of
            Singapore, with the registered office at: 176 JOO CHIAT ROAD,
            #02-02, Singapore (427447), registration number 201922390D and from
            time to time, its subsidiaries and partners (together the “Group”)
            and each being “member of the Group”, “we”, “us” for the purposes of
            this Privacy Policy are &quot;data controller&quot; of your personal
            information and “processor” of certain personal information, as
            described in more details in this Privacy Policy, recognize our
            responsibilities in relation to the collection, holding, processing,
            use and/or transfer of personal data under the applicable data
            protection laws.
          </p>
          <p className={paragraphStyles}>
            Personal data will be collected only for lawful and relevant
            purposes and all practicable steps will be taken to ensure that
            personal data held by us is accurate. We will use your personal data
            which we may from time to time collect in accordance with this
            Privacy Policy.
          </p>
          <p className={paragraphStyles}>
            We regularly review this Privacy Policy and may from time to time
            revise it or add specific instructions, policies and terms. Where
            any changes to this Privacy Policy are material, we will notify you
            accordingly.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Legal Basis</h2>
          <p className={paragraphStyles}>
            We need to collect certain types of information for compliance with
            legal requirements relating to our anti-fraud/anti-money laundering
            (AML) and know your customer (KYC) obligations under the applicable
            legal acts on protection of personal data. If this information is
            not provided we cannot agree to provide a service to you. Your
            personal information may also be processed if it is necessary on
            reasonable request by a law enforcement or regulatory authority,
            body or agency or in the defence of legal claims. We will not delete
            personal information if relevant to an investigation or a dispute.
            It will continue to be stored until those issues are fully resolved.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Data collocation and storage</h2>
          <p className={paragraphStyles}>
            This Privacy Policy describes how we use your personal information
            when you use our website(s) or your business supplies services or
            products to us or we provide services to your business.
          </p>
          <p className={paragraphStyles}>
            We will collect, store and use your personal information to allow
            access to this website, register our customers, and provide our
            services and for the purposes set out in more detail below.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>What information we collect</h2>
          <p className={listItemStyles}>
            Basic Personal Data: name, surname, job title etc.
          </p>
          <p className={listItemStyles}>
            Identification information and other background verification data:
            (your or your representative’s, ultimate beneficiary owners) – name,
            surname, personal identity code, date of birth, address,
            nationality, gender, passport or ID card copy, evidence of
            beneficial ownership or the source of funds, number of shares held,
            voting rights or share capital part, title.
          </p>
          <p className={listItemStyles}>
            Transaction data: beneficiary details, date, time, amount and
            currency which was used, name/IP address of sender and receiver,
            accounts, amount of transactions, income, location, etc.
          </p>
          <p className={listItemStyles}>
            Information related to legal requirements: data resulting from
            enquiries made by the authorities, data that enables us to perform
            anti-money laundering requirements and ensure the compliance with
            international sanctions, including the purpose of the business
            relationship and whether you are a politically exposed person and
            other data that is required to be processed by us in order to comply
            with the legal obligation to “know your client”.
          </p>
          <p className={listItemStyles}>
            Contact Data: registered/actual place of residence, phone number,
            e–mail address etc.
          </p>
          <p className={paragraphStyles}>
            Purposes and legal basis for Personal Data processing
          </p>
          <p className={paragraphStyles}>
            We collect personal data for the purposes listed below:
          </p>
          <p className={listItemStyles}>
            Conclusion of the contract or for performance of measures at your
            request prior to the conclusion of the contract (to identify and
            verify the clients).
          </p>
          <p className={paragraphStyles}>
            We may process your Basic Personal Data, Identification and other
            background verification Data, Contact Information and other Personal
            Data (in order to identify the possibility of providing services).
          </p>
          <p className={paragraphStyles}>
            Legal basis: concluding a contract with you, to fulfilling our
            legitimate interests and/or fulfilling the legal obligations
            applicable to us.
          </p>
          <p className={listItemStyles}>
            Fulfilment of a contract concluded with you.
          </p>
          <p className={paragraphStyles}>
            For this purpose, we may process your Basic Personal Data,
            Identification and other background verification Data, Transaction
            Data, Information which is related to legal requirements, Contact
            Information and other Personal Data provided to us by or on behalf
            of you or generated by us in the course of providing services.
          </p>
          <p className={paragraphStyles}>
            Legal basis: performance of a contract signed with you, fulfilling
            our or third parties’ legitimate interests and/or compliance with
            legal obligations applicable to us.
          </p>
          <p className={listItemStyles}>Compliance with legal obligations.</p>
          <p className={paragraphStyles}>
            For this purpose, we may process your Basic Personal Data,
            Identification and other background verification Data, Transaction
            Data, Information which is related to legal requirements, Contact
            Information and other Personal Data provided to us by or on behalf
            of you or generated by us in the course of providing services.
          </p>
          <p className={paragraphStyles}>
            Legal basis: fulfilling our or third parties’ legitimate interests
            and/or compliance with legal obligations applicable to us.
          </p>
          <p className={listItemStyles}>
            To provide an answer when you contact us through our website or
            other communication measures
          </p>
          <p className={paragraphStyles}>
            For this purpose, we may process your Basic Personal Data, Contact
            Information and other Personal Data provided to us by or on behalf
            of you.
          </p>
          <p className={paragraphStyles}>
            Legal basis: your consent, fulfilling our or third parties’
            legitimate interests.
          </p>
          <p className={paragraphStyles}>
            Under Legitimate Interest we mean the interest of ours as a business
            in conducting and managing our services to enable us to provide to
            you and offer the most secure experience.
          </p>
          <p className={paragraphStyles}>
            Under Legal Obligation we mean processing your Personal Data where
            it is necessary for compliance with a legal or regulatory obligation
            that we are subject to.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>How long do we keep your information</h2>
          <p className={paragraphStyles}>
            We will keep customer information for the period when the customer
            has a business relation with us, and a further five years, and such
            further period during which you may bring a claim against us and for
            us to be able to defend ourselves. Where you apply for a business
            relation but we do not proceed, we will store your information for a
            reasonable period in case you make a repeat application.
          </p>
          <p className={paragraphStyles}>
            We will keep information about visitors to our websites (not being
            customers) for a reasonable length of time that lets us understand
            how people use our website and any technical issues they have.
            Usually this will not exceed 12 months.
          </p>
          <p className={paragraphStyles}>
            We will keep information about individuals who are our contacts at
            our business customer and suppliers for the duration of our
            relationship with the relevant business and where we are not made
            aware that the individual no longer works for it. We may keep our
            correspondence with these individuals for longer where relevant to
            our transactions with the business.
          </p>
          <p className={paragraphStyles}>
            For deleting your personal data please contact support.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>
            Information we share with Employees and Partners
          </h2>
          <p className={paragraphStyles}>
            There are certain circumstances where we may transfer your personal
            data to our employees, contractors and to other parties, as selected
            according to different case.
          </p>
          <p className={paragraphStyles}>
            We may transfer your personal information to potential buyers of our
            business, contractors, and to our professional advisers (such as
            lawyers, accountants, auditors, IT consultants, management
            consultants).
          </p>
          <p className={paragraphStyles}>
            Your personal information may be transferred to other third party
            organizations if we&#39;re required to by law, or under any
            regulatory code or practice we follow, or if we are asked by any
            public or regulatory authority.
          </p>
          <p className={paragraphStyles}>Where your information will be held</p>
          <p className={paragraphStyles}>
            We ensure the implementation of appropriate technical,
            organizational and administrative security measures required to
            ensure the security of your Personal Data processing, in order to
            protect your Personal Data from loss, misuse, accidental or unlawful
            destruction, modification, disclosure, unauthorized access or any
            other unlawful handling.
          </p>
          <p className={paragraphStyles}>
            Third-party service providers that may engage in the processing of
            Personal Data on our behalf (for the purposes indicated above) are
            also contractually obligated to respect the confidentiality of the
            Personal Data.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Using cookies</h2>
          <p className={paragraphStyles}>
            If you access our information or services through the Fibers Pte Ltd
            website, you should be aware that cookies are used. Cookies are data
            files stored on your browser. If you have accepted cookies by using
            tools displayed when entering the Fibers Pte Ltd website, the
            website automatically installs and uses them on your browser when
            you access it. For more information on how to control your Cookie
            settings and browser settings or how to delete Cookies on your hard
            drive, please read the Cookies Policy.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Your rights</h2>
          <p className={paragraphStyles}>
            You have certain rights in relation to your information. Under
            certain circumstances and in accordance with applicable data
            protection laws, you may have the right:
          </p>
          <p className={listItemStyles}>
            to be told how we use your information and obtain access to your
            information;
          </p>
          <p className={listItemStyles}>
            to have your information rectified or erased or place restrictions
            on processing your information;
          </p>
          <p className={listItemStyles}>
            to object to the processing of your information e.g. for direct
            marketing purposes or where the processing is based on our
            legitimate interests;
          </p>
          <p className={listItemStyles}>
            to have any information you provided to us on an automated basis
            returned to you in a structured, commonly used and machine-readable
            format, or sent directly to another company, where technically
            feasible (“data portability”);
          </p>
          <p className={listItemStyles}>
            where the processing of your information is based on your consent,
            to withdraw that consent subject to legal or contractual
            restrictions;
          </p>
          <p className={listItemStyles}>
            to object to any decisions based on the automated processing of your
            personal data, including profiling; and
          </p>
          <p className={listItemStyles}>
            to lodge a complaint with the supervisory authority responsible for
            data protection matters.
          </p>
          <p className={paragraphStyles}>
            If we hold any information about you which is incorrect or if there
            are any changes to your details, please let us know by so that we
            can keep our records accurate and up to date.
          </p>
          <p className={paragraphStyles}>
            If you withdraw your consent to the use of your personal information
            for purposes set out in our Privacy Notice, we may not be able to
            provide you with access to all or parts of our website,
            applications, and services.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Links to Third Party Website</h2>
          <p className={paragraphStyles}>
            Our website, newsletters, email updates and other communications,
            from time to time, may contain links to and from the websites of
            others including our partner networks, advertisers and other group
            companies and/or social networks as offered to you and supported by
            your browser.
          </p>
          <p className={paragraphStyles}>
            The personal data that you provide through these websites is not
            subject to this Privacy Policy and the treatment of your personal
            data by such websites is not our responsibility. If you follow a
            link to any of these websites, please note that these websites have
            their own privacy notices which will set out how your information is
            collected and processed when visiting those sites. For more
            information about the purpose and scope of data collection and
            processing in connection with social sharing features, please visit
            the privacy notices of entities through which you chose to share.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Automated Decision Making</h2>
          <p className={paragraphStyles}>
            We may use some instances of your data in order customize our
            Services and the information we provide to you, and to address your
            needs - such as your country of address and transaction history. For
            example, if you frequently send funds from one particular currency
            to another, we may use this information to inform you of new product
            updates or features that may be useful for you. When we do this, we
            take all necessary measures to ensure that your privacy and security
            are protected - and we only use pseudonymized data where ever
            possible.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Changes to Privacy Policy</h2>
          <p className={paragraphStyles}>
            We may change this Privacy Policy from time to time. However, we
            will not reduce your rights under this Privacy Policy. We will
            always update this Privacy Policy on our website, so please try to
            read it when you visit the website (the ‘last updated’ reference
            tells you when we last updated this Privacy Policy).
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Further Information</h2>
          <p className={paragraphStyles}>
            If you have any questions, concerns or complaints regarding our
            compliance with this Privacy Policy and the data protection laws, or
            if you wish to exercise your rights, we encourage you to first
            contact us using the contact details below. We will investigate and
            attempt to resolve complaints and disputes and will make every
            reasonable effort to honour your wish to exercise your rights as
            quickly as possible and in any event, within the timescales provided
            by data protection laws. Any questions, comments and requests
            regarding this Privacy Policy should be addressed by writing to us
            at: 176 JOO CHIAT ROAD, #02-02, Singapore (427447) or by sending an
            e-mail to: info@fibersltd.com
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className={titleStyles}>Governing Law</h2>
          <p className={paragraphStyles}>
            This Data Protection Policy and your use of this website is governed
            by Singapore law.
          </p>
        </div>
      </div>
    </Layout>
  );
}
