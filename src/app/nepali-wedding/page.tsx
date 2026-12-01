import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'A Nepali Wedding | Tara & Bandana',
  description: 'A short guest guide to Hindu wedding traditions in Jhapa and among Bhutanese Nepali families.',
};

const traditions = [
  {
    title: 'The groom’s procession',
    description: <>
      You may hear the drums before you see the <i>janti</i>, the family and friends
      who accompany the groom. As the bride’s family welcomes them, relatives may
      present <i>saipata</i>, gifts of food brought to share with their hosts.
    </>,
  },
  {
    title: 'An exchange of garlands',
    description: <>
      In a ceremony called <i>swayambar</i>, the bride and groom place flower
      garlands around each other’s necks. It’s a way of saying “I choose you”
      in front of both families.
    </>,
  },
  {
    title: 'Promises by the fire',
    description: <>
      The couple sits beside a sacred fire in the <i>mandap</i>, the space set
      aside for the ceremony. A priest chants prayers. With the end of the bride’s
      sari tied to the groom’s scarf, they walk around the fire together, asking
      it to witness their promises.
    </>,
  },
  {
    title: 'Signs of marriage',
    description: <>
      The groom places <i>sindoor</i>, a red powder, along the part in the
      bride’s hair. He may also give her a <i>pote</i>, a necklace of tiny glass
      beads. Both are traditional signs of marriage that the bride can continue
      to wear after the wedding.
    </>,
  },
  {
    title: 'The family’s blessing',
    description: <>
      Elders offer <i>tika</i>, a small mark on the couple’s foreheads, as they
      wish the newlyweds a long, happy life together. Then family and friends
      gather for a <i>bhoj</i>, a celebratory meal.
    </>,
  },
];

export default function NepaliWeddingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FAFAF8] to-[#F5F1ED]">
      <Navigation />
      <PageHeader
        title="A Nepali Wedding"
        subtitle="If this is your first Nepali wedding, here are a few moments to look for. These Hindu traditions are familiar to many families in Jhapa, in eastern Nepal, and to many Bhutanese Nepali families. Each family has its own way of celebrating."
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
