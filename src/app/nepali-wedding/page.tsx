import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'A Nepali Wedding | Tara & Bandana',
  description: 'A short guest guide to Hindu wedding traditions in Jhapa and among Bhutanese Nepali families.',
};

const traditions = [
  {
    title: 'Janti and the welcome',
    description: <>
      The bride’s family welcomes the <i>janti</i>, the procession of relatives
      and friends who arrive with the groom, often dancing to music. Under the
      wedding canopy, or <i>mandap</i>, a priest lights the sacred fire that
      will witness the couple’s vows.
    </>,
  },
  {
    title: 'Swayamvar',
    description: <>
      The bride places a flower garland around the groom’s neck to show that
      she chooses him. He places one around hers in return. Some couples also
      exchange rings during this ceremony.
    </>,
  },
  {
    title: 'Kanya Daan',
    description: <>
      The bride’s parents traditionally give her away by placing her hand in
      the groom’s. As the priest recites a prayer, they may pour milk and water
      over the couple’s joined hands and offer their blessing.
    </>,
  },
  {
    title: 'Sindoor and tilhari',
    description: <>
      The groom places <i>sindoor</i>, a red powder, in the part of the bride’s
      hair. He may also give her a <i>tilhari</i>, a gold pendant on strands
      of tiny beads. Both are signs of marriage.
    </>,
  },
  {
    title: 'The knot and the fire',
    description: <>
      A knot called <i>gathbandhan</i> joins the bride’s sari to the groom’s
      scarf. With the knot between them, they walk around the fire, one
      following the other. In this tradition they make four rounds. They then take
      seven steps together, called <i>saptapadi</i>. Each step carries a
      promise. The last is to be lifelong friends.
    </>,
  },
  {
    title: 'Bidai, the farewell',
    description: <>
      At the close of the wedding, the bride says goodbye to her family.
      They bless the newlyweds before the couple leaves together. Traditionally,
      the groom’s family welcomes the bride when they arrive at his home.
    </>,
  },
  {
    title: 'The reception',
    description: <>
      Family and friends share a <i>bhoj</i>, a wedding feast, and offer the
      newlyweds their good wishes. We’ll celebrate in Columbus the day after
      our ceremony. We hope you’ll join us on the dance floor!
    </>,
  },
];

export default function NepaliWeddingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FAFAF8] to-[#F5F1ED]">
      <Navigation />
      <PageHeader
        title="A Nepali Wedding"
        subtitle="Follow a Nepali Hindu wedding from the groom’s arrival to the reception. These traditions are familiar to many families in Jhapa, in eastern Nepal, and to many Bhutanese Nepali families. The order can vary by family."
      />

      <ol className="mx-auto max-w-3xl px-6 pb-16 sm:px-8 md:pb-24">
        {traditions.map(({ title, description }) => (
          <li key={title} className="grid gap-2 border-t border-[#D4AF85]/60 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8 sm:py-8">
            <h2 className="m-0 text-2xl leading-tight text-[#654C38]">{title}</h2>
            <p className="m-0 leading-7 text-[#3D3229]">{description}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
