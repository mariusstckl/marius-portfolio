import { useState } from "react";
import type { ReactNode } from "react";

type Page = "home" | "imprint" | "privacy";

const shared = {
  fontFamily: "'Noto Sans', sans-serif",
  color: "#191b2b",
};

const labelStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontWeight: 300,
  fontSize: "12px",
  color: "#191b2b",
};

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="no-underline hover:underline text-left"
      style={{ ...shared, fontWeight: 400, fontSize: "11px", background: "none", border: "none", cursor: "pointer", padding: 0 }}
    >
      ← Back
    </button>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <h2 style={{ ...labelStyle, margin: 0, fontWeight: 300 }}>{title}</h2>
      <div style={{ ...shared, fontWeight: 400, fontSize: "11px", lineHeight: "1.6" }}>
        {children}
      </div>
    </div>
  );
}

function ImprintPage({ onBack }: { onBack: () => void }) {
  return (
    <main
      className="min-h-screen w-full flex justify-center"
      style={{ backgroundColor: "#f4f5f7", padding: "80px 24px" }}
    >
      <div style={{ width: "300px", display: "flex", flexDirection: "column", gap: "40px" }}>
        <BackLink onClick={onBack} />

        <h1 style={{ ...labelStyle, fontSize: "20px", margin: 0 }}>Imprint</h1>

        <Section title="Responsible">
          <p>Marius Stöckle</p>
          <p>Aichelbergstraße 689</p>
          <p>73230 Kirchheim unter Teck</p>
          <p style={{ marginTop: "8px" }}>
            <a href="tel:+4915738924027" className="no-underline hover:underline" style={{ color: "#191b2b" }}>+49 157 389 240 27</a>
          </p>
          <p>
            <a href="mailto:m.stoeckle@userhaus.com" className="no-underline hover:underline" style={{ color: "#191b2b" }}>m.stoeckle@userhaus.com</a>
          </p>
          <p style={{ marginTop: "8px" }}>VAT ID: DE369735356</p>
        </Section>

        <Section title="Liability for Content">
          <p>As a service provider, we are responsible for our own content on these pages in accordance with general law pursuant to § 7 para. 1 TMG. According to §§ 8 to 10 TMG, however, we are not obligated as a service provider to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity. Obligations to remove or block the use of information under general law remain unaffected. Liability in this regard is only possible from the point in time at which a concrete infringement of the law becomes known. If we become aware of any such infringements, we will remove the relevant content immediately.</p>
        </Section>

        <Section title="Liability for Links">
          <p>Our website contains links to external websites of third parties over whose content we have no influence. Therefore, we cannot accept any liability for this external content. The respective provider or operator of the linked pages is always responsible for the content of those pages. The linked pages were checked for possible legal violations at the time of linking. Illegal content was not apparent at the time of linking. However, ongoing monitoring of the content of linked pages is not reasonable without concrete evidence of an infringement. If we become aware of legal violations, we will remove such links immediately.</p>
        </Section>

        <Section title="Copyright">
          <p>The content and works created by the site operators on these pages are subject to German copyright law. Reproduction, processing, distribution and any form of commercialization of such material beyond the scope of the copyright law require the written consent of its respective author or creator. Downloads and copies of this site are only permitted for private, non-commercial use. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you become aware of a copyright infringement, please inform us accordingly. If we become aware of any infringements, we will remove such content immediately.</p>
        </Section>

        <Section title="Dispute Resolution">
          <p>We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>
        </Section>
      </div>
    </main>
  );
}

function PrivacyPage({ onBack }: { onBack: () => void }) {
  return (
    <main
      className="min-h-screen w-full flex justify-center"
      style={{ backgroundColor: "#f4f5f7", padding: "80px 24px" }}
    >
      <div style={{ width: "300px", display: "flex", flexDirection: "column", gap: "40px" }}>
        <BackLink onClick={onBack} />

        <h1 style={{ ...labelStyle, fontSize: "20px", margin: 0 }}>Data Privacy</h1>

        <Section title="Overview">
          <p>The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data by which you can be personally identified. For detailed information on the subject of data protection, please refer to our privacy policy listed below.</p>
        </Section>

        <Section title="Data Collection">
          <p>Data on this website is collected in two ways: data you provide directly (e.g. via a contact form), and data collected automatically by our IT systems when you visit the website (e.g. browser type, operating system, time of access). Some of this data is collected to ensure the website functions correctly; other data may be used to analyze your usage behavior.</p>
        </Section>

        <Section title="Your Rights">
          <p>You have the right to receive information about the origin, recipient and purpose of your stored personal data free of charge at any time. You also have the right to request correction or deletion of this data. If you have given your consent to data processing, you can withdraw this consent at any time for the future. You also have the right to request the restriction of processing of your personal data under certain circumstances. Furthermore, you have the right to lodge a complaint with the competent supervisory authority.</p>
        </Section>

        <Section title="Hosting – Cloudflare Pages">
          <p>This website is hosted by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you visit our website, Cloudflare collects various log files including IP addresses to deliver and secure the site. Cloudflare may set cookies that are strictly necessary for rendering the page, load balancing, and security.</p>
          <p style={{ marginTop: "8px" }}>Legal basis: Art. 6 para. 1 lit. f GDPR (legitimate interest in reliable, secure website delivery). Data transfer to the USA is based on the EU Commission's standard contractual clauses.</p>
        </Section>

        <Section title="Legal Bases">
          <p>Where we obtain your consent for processing personal data, Art. 6 para. 1 lit. a GDPR serves as the legal basis. For processing necessary for the performance of a contract, Art. 6 para. 1 lit. b GDPR applies. For legal obligations, Art. 6 para. 1 lit. c GDPR applies. For legitimate interests, Art. 6 para. 1 lit. f GDPR applies.</p>
        </Section>

        <Section title="Data Transfer to the USA">
          <p>This website uses tools from companies based in the USA. When these tools are active, your personal data may be transferred to the US servers of the respective companies. The USA does not have a level of data protection comparable to that of the EU. US authorities may access stored data for monitoring purposes. We have no influence over these processing activities.</p>
        </Section>

        <Section title="Right to Object">
          <p>You have the right to object at any time, on grounds relating to your particular situation, to processing of personal data concerning you which is based on Art. 6 para. 1 lit. e or f GDPR. If personal data is processed for direct marketing purposes, you have the right to object at any time to processing of personal data for such marketing.</p>
        </Section>

        <Section title="SSL/TLS Encryption">
          <p>This site uses SSL or TLS encryption for security reasons and to protect the transmission of confidential content. An encrypted connection is indicated by the browser address bar changing from "http://" to "https://" and by the padlock icon. When SSL or TLS encryption is activated, the data you transmit to us cannot be read by third parties.</p>
        </Section>

        <Section title="Cookies">
          <p>Our website uses cookies. Some cookies are technically necessary (legal basis: Art. 6 para. 1 lit. f GDPR); others require your consent (Art. 6 para. 1 lit. a GDPR). You can configure your browser to inform you about the use of cookies and to allow cookies only in individual cases, to exclude the acceptance of cookies for specific cases or in general, and to activate the automatic deletion of cookies when closing the browser.</p>
        </Section>

        <Section title="Server Log Files">
          <p>The website provider automatically collects and stores information that your browser transmits to us in server log files. This includes browser type and version, operating system, referrer URL, hostname of the accessing computer, time of the server request, and IP address. This data is not merged with other data sources. Legal basis: Art. 6 para. 1 lit. f GDPR.</p>
        </Section>

        <Section title="Contact">
          <p>When you contact us by email or phone, your inquiry including all personal data derived from it will be stored and processed for the purpose of handling your request. We will not pass on this data without your consent. Legal basis: Art. 6 para. 1 lit. b GDPR (contractual necessity) or Art. 6 para. 1 lit. f GDPR (legitimate interest in responding to inquiries).</p>
        </Section>

        <Section title="Right to Information, Deletion and Correction">
          <p>You have the right at any time to receive free information about your stored personal data, its origin and recipients, and the purpose of the data processing, and, if applicable, the right to correct or delete this data. For this and other questions on the subject of personal data, you can contact us at any time.</p>
        </Section>

        <Section title="Objection to Advertising Emails">
          <p>We hereby expressly prohibit the use of contact data published as part of the imprint obligation for sending unsolicited advertising and information material. The operators of this website expressly reserve the right to take legal action in the event of unsolicited advertising information being sent.</p>
        </Section>
      </div>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");

  if (page === "imprint") return <ImprintPage onBack={() => setPage("home")} />;
  if (page === "privacy") return <PrivacyPage onBack={() => setPage("home")} />;

  return (
    <main
      className="min-h-screen w-full flex items-center justify-center"
      style={{ backgroundColor: "#f4f5f7" }}
    >
      <div
        className="flex flex-col items-center not-italic"
        style={{ color: "#191b2b", gap: "83px" }}
      >
        {/* Top block — fixed 300px wide */}
        <div
          className="flex flex-col items-center"
          style={{ gap: "40px", width: "300px" }}
        >
          {/* Headline + name block */}
          <div className="flex flex-col w-full" style={{ gap: "32px" }}>
            {/* Big serif headline */}
            <h1
              className="text-center w-full"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "32px",
                letterSpacing: "-0.02em",
                lineHeight: "32px",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>I unfog complexity</span>
              <span style={{ display: "block" }}>to reveal clarity</span>
            </h1>

            {/* Name + tagline */}
            <div
              className="flex flex-col w-full text-center"
              style={{
                fontFamily: "'Noto Sans', sans-serif",
                fontWeight: 400,
                fontSize: "12.4px",
                lineHeight: "normal",
                gap: "4px",
              }}
            >
              <p className="whitespace-nowrap">Marius Stöckle</p>
              <p className="whitespace-nowrap" style={{ letterSpacing: "0.08px" }}>
                UX Designer. Based in Stuttgart. Working worldwide.
              </p>
            </div>
          </div>

          {/* Info rows — fixed 300px wide */}
          <div className="flex flex-col" style={{ gap: "24px", lineHeight: "normal", width: "300px" }}>
            <div className="flex items-start">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "12px", width: "84px", flexShrink: 0 }}>
                services
              </p>
              <p style={{ fontFamily: "'Noto Sans', sans-serif", fontWeight: 400, fontSize: "11px", width: "216px", flexShrink: 0, textTransform: "uppercase" }}>
                UX Design / UX Research / Screen &amp; UI Design / Interaction Design / Information Design
              </p>
            </div>

            <div className="flex items-start">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "12px", width: "84px", flexShrink: 0 }}>
                customers
              </p>
              <p style={{ fontFamily: "'Noto Sans', sans-serif", fontWeight: 400, fontSize: "11px", width: "216px", flexShrink: 0 }}>
                HUGO BOSS / PHOENIX / SOLID SENSE / ABSICHT / TOSSTEC / ESPER / AZAN STRENGTH
              </p>
            </div>

            <div className="flex items-start">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "12px", width: "84px", flexShrink: 0 }}>
                work
              </p>
              <p style={{ fontFamily: "'Noto Sans', sans-serif", fontWeight: 400, fontSize: "11px", width: "216px", flexShrink: 0, textTransform: "uppercase" }}>
                Interactive exhibit / E-Commerce / Website / Customer Portal / ERP
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div
          className="text-center flex flex-col"
          style={{ fontFamily: "'Noto Sans', sans-serif", fontWeight: 400, fontSize: "11px", lineHeight: "normal", gap: "4px" }}
        >
          <a href="mailto:m.stoeckle@userhaus.com" className="no-underline hover:underline" style={{ color: "#191b2b" }}>
            m.stoeckle@userhaus.com
          </a>
          <a href="tel:+4915738924027" className="no-underline hover:underline" style={{ color: "#191b2b" }}>
            +49 15738924027
          </a>
        </div>

        {/* Footer */}
        <footer
          className="text-center"
          style={{ fontFamily: "'Noto Sans', sans-serif", fontWeight: 400, fontSize: "11px", lineHeight: "normal" }}
        >
          <button onClick={() => setPage("imprint")} className="no-underline hover:underline" style={{ color: "#191b2b", background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit" }}>
            Imprint
          </button>
          {" / "}
          <button onClick={() => setPage("privacy")} className="no-underline hover:underline" style={{ color: "#191b2b", background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit" }}>
            Data privacy
          </button>
        </footer>
      </div>
    </main>
  );
}
