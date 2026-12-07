import AppBar from "../components/AppBar";
import LegalFooter from "../components/LegalFooter";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Do I need an account?",
    a: "No. Pick a spirit, then set up a tasting or join one. Add your email if you want your past tastings to show up when you come back. There is no password.",
  },
  {
    q: "How do I join a tasting?",
    a: "The host shares a link, QR code or join code. Open it, add your name and email, then rate each pour and take the quiz.",
  },
  {
    q: "How do I find my past tastings?",
    a: "Enter the same email you used before. Your tastings are saved under it. We store nothing else about you.",
  },
  {
    q: "What does “Bottled-in-Bond” mean?",
    a: "Bottled-in-Bond is bourbon's gold standard, set by the Bottled-in-Bond Act of 1897: 100 proof, the product of one distillery and one distilling season, aged at least four years in a federally bonded warehouse. It's a legal guarantee of authenticity and provenance — and nothing but water may be added to proof it down. We label these expressions where verified.",
  },
  {
    q: "Are my tasting notes private?",
    a: "Yes. Personal notes are private to you. Reviews are only shared with the community if you explicitly choose to publish them. See our Privacy Policy for details.",
  },
  {
    q: "How much does it cost?",
    a: "The app is free to use.",
  },
  {
    q: "Is Scotch Roam affiliated with the brands shown?",
    a: "No. We are independent. Bottle names and labels are trademarks of their owners, shown for identification and education only.",
  },
];

export default function FAQ() {
  return (
    <>
      <AppBar title="FAQ" back />
      <main className="screen info">
        <div className="page-title">
          <span className="kicker">Questions &amp; answers</span>
          <h1>Frequently Asked</h1>
        </div>

        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>

        <LegalFooter />
      </main>
    </>
  );
}
