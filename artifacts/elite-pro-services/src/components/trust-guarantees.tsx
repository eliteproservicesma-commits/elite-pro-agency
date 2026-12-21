import type { Locale } from '@/data/translations';
import growthIcon from '@/assets/ui-icons/trust-growth.png';
import paymentIcon from '@/assets/ui-icons/trust-payment.png';
import securityIcon from '@/assets/ui-icons/trust-security.png';
import supportIcon from '@/assets/ui-icons/trust-support.png';

const copy: Record<Locale, { eyebrow: string; title: string; items: string[] }> = {
  ar: {
    eyebrow: 'التزامنا / 07',
    title: 'تعاون واضح من البداية.',
    items: ['تسليم بالمراحل مع مراجعة', 'تعديلات محددة فالعرض', 'تواصل مباشر بالواتساب والبريد', 'خلاص على مراحل: نص قبل ونص فالتسليم'],
  },
  en: {
    eyebrow: 'Our commitment / 07',
    title: 'A clear, considered partnership.',
    items: ['Staged delivery with review', 'Revisions defined in the proposal', 'Direct contact on WhatsApp and email', 'Phased payment: half upfront, half on delivery'],
  },
  fr: {
    eyebrow: 'Notre engagement / 07',
    title: 'Un partenariat clair dès le départ.',
    items: ['Livraison par étapes avec validation', 'Révisions définies dans le devis', 'Contact direct sur WhatsApp et e-mail', 'Paiement échelonné : moitié à l’avance, moitié à la livraison'],
  },
  es: {
    eyebrow: 'Nuestro compromiso / 07',
    title: 'Una colaboración clara desde el inicio.',
    items: ['Entrega por fases con revisión', 'Revisiones definidas en el presupuesto', 'Contacto directo por WhatsApp y email', 'Pago por fases: mitad al inicio, mitad en la entrega'],
  },
  de: {
    eyebrow: 'Unser Versprechen / 07',
    title: 'Klare Zusammenarbeit von Anfang an.',
    items: ['Lieferung in Phasen mit Abstimmung', 'Im Angebot festgelegte Korrekturen', 'Direkter Kontakt per WhatsApp und E-Mail', 'Zahlung in Schritten: Hälfte vorab, Hälfte bei Lieferung'],
  },
};

const icons = [securityIcon, growthIcon, supportIcon, paymentIcon];

export function TrustGuarantees({ locale }: { locale: Locale }) {
  const content = copy[locale];

  return (
    <section className="trust-section" aria-labelledby="trust-heading">
      <div className="wrap">
        <div className="trust-heading">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 id="trust-heading">{content.title}</h2>
        </div>
        <div className="trust-grid">
          {content.items.map((item, index) => (
            <article className="trust-card" key={item}>
              <span className="trust-icon">
                <img src={icons[index]} alt="" aria-hidden="true" />
              </span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
