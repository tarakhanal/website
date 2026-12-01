import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Wedding Ceremony | Tara & Bandana',
  description: 'A guest guide to the Nepali Hindu traditions in Tara and Bandana’s wedding ceremony.',
};

const traditions = [
  {
    title: 'Welcoming the groom',
    description: <>
      The groom arrives with his <i>janti</i>, a procession of family and friends
      dancing to music. The bride’s family greets him with a flower garland and
      a <i>tika</i>, a mark of blessing on his forehead.
    </>,
  },
  {
    title: 'Exchanging garlands',
    description: <>
      Under the wedding canopy, the bride and groom place flower garlands around
      each other’s necks. In this moment, called <i>Swayamvar</i>, they choose
      each other as partners for life in front of their families.
    </>,
  },
  {
    title: 'Hiding the groom’s shoes',
    description: <>
      The bride’s siblings sneak away with the groom’s shoes. To get them back,
      he has to strike a bargain with his new in-laws. This playful tradition
      is called <i>jutta lukaune</i>.
    </>,
  },
  {
    title: 'Washing the groom’s feet',
    description: <>
      In <i>goda dhune</i>, the bride’s parents wash the groom’s feet with milk
      and water to welcome him into their family. They sprinkle a little of the
      water on the bride as a blessing for a happy marriage.
    </>,
  },
  {
    title: 'Giving the bride’s hand',
    description: <>
      During <i>Kanyadaan</i>, the bride’s parents place her hand in the groom’s.
      With prayers and blessings, they entrust their daughter to him and ask him
      to care for her throughout their married life.
    </>,
  },
  {
    title: 'Signs of marriage',
    description: <>
      The groom applies <i>sindoor</i>, a red powder, along the part in the
      bride’s hair. He then places a beaded necklace called a <i>pote</i> around
      her neck. Both are traditional signs of marriage.
    </>,
  },
  {
    title: 'Circling the sacred fire',
    description: <>
      A wedding knot joins the bride’s sari to the groom’s scarf. With the knot
      between them, they follow one another around the sacred fire seven times.
      These rounds, called <i>agni parikrama</i>, express their love, trust, and
      commitment to each other, with the fire as their witness.
    </>,
  },
  {
    title: 'Saying goodbye',
    description: <>
      At <i>Bidai</i>, the bride says goodbye to her family before leaving with
      the groom. Her family sends her off with their love and blessings as the
      newlyweds begin their life together.
    </>,
  },
];

export default function NepaliWeddingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FAFAF8] to-[#F5F1ED]">
      <Navigation />
      <PageHeader
        title="Wedding Ceremony"
        subtitle="With our families beside us, we’ll exchange flower garlands and circle the sacred fire as we begin our life as husband and wife."
      />

      <div className="mx-auto max-w-3xl px-6 pb-16 sm:px-8 md:pb-24">
        <ol>
          {traditions.map(({ title, description }) => (
            <li key={title} className="grid gap-2 border-t border-[#D4AF85]/60 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8 sm:py-8">
              <h2 className="m-0 text-2xl leading-tight text-[#654C38]">{title}</h2>
              <p className="m-0 leading-7 text-[#3D3229]">{description}</p>
            </li>
          ))}
        </ol>
        <section className="border-t border-[#D4AF85]/60 pt-8 text-center">
          <h2 className="mb-2 text-2xl text-[#654C38]">The reception</h2>
          <p className="mx-auto max-w-xl leading-7 text-[#3D3229]">
            Family and friends share a <i>bhoj</i>, a wedding feast, and offer the
            newlyweds their good wishes. We’ll celebrate in Columbus the day after
            our ceremony. We hope you’ll join us on the dance floor!
          </p>
        </section>
      </div>
    </main>
  );
}
