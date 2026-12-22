const NS = window.JunkEnPoyDesignSystem_03f858;
const { SectionHeading, PhoneButton, CheckItem } = NS;
window.KIT = window.KIT || {};

/** Contact = call or text. No forms — one tap to a real person. */
function Contact() {
  return (
    <section id="contact" style={{ background: 'var(--ink-900)' }}>
      <div style={{ maxWidth: 'var(--container-narrow)', margin: '0 auto', padding: 'var(--section-y) var(--gutter)' }}>
        <SectionHeading onDark align="center" eyebrow="Get Started" title="Call or text for a free estimate"
          lead="Text a photo of your junk and we'll send a price back. Same-day replies." />
        <div style={{ maxWidth: 460, margin: '2.25rem auto 0', display: 'grid', gap: '1rem' }}>
          <PhoneButton mode="call" />
          <PhoneButton mode="text" variant="outline" />
        </div>
      </div>
    </section>
  );
}
window.KIT.Contact = Contact;
