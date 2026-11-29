'use client';

import { useRef, useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Image, { StaticImageData } from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

import howItStarted  from '@/app/images/gallery/how-it-started.jpg';
import holdingHands  from '@/app/images/holding-hands.jpg';
import cleveland  from '@/app/images/gallery/cleveland.jpg';
import erie1  from '@/app/images/gallery/erie1.jpeg';
import firstBirthdayHangout  from '@/app/images/gallery/taras-first-birthday.jpg';
import bandanasFirstBirthdayCelebration  from '@/app/images/gallery/bandanas-birthday.jpg';
import erie2  from '@/app/images/gallery/random_pic_erie.jpg';
import erie3  from '@/app/images/gallery/erie3.jpg';
import erie4  from '@/app/images/gallery/erie4.jpg';
import firstFlight from '@/app/images/gallery/first flight.jpeg';
import parasailing from '@/app/images/gallery/parasailing.jpeg';
import jetSkiing from '@/app/images/gallery/jetSkiing.jpg';
import mirrorSelfie from '@/app/images/gallery/florida-selfie.jpeg';
import alleghany from '@/app/images/gallery/alleghany.jpg';
import redSandBeach from '@/app/images/gallery/red_sand_beach.jpg';
import skydiving from '@/app/images/gallery/skydiving.jpg';
import horseRiding from '@/app/images/gallery/horseback-riding.jpg';
import kayaking from '@/app/images/gallery/kayaking.jpg';
import washingtonDC from '@/app/images/gallery/dc.jpg';
import macafeeKnob from '@/app/images/gallery/mcafee-knob.jpg';
import gatlinburgh from '@/app/images/gallery/gatlinburg.jpg';
import cooperStatePark from '@/app/images/gallery/cooperState.jpg';
import niagaraFalls from '@/app/images/gallery/niagara falls.jpg';
import lanternFestival from '@/app/images/gallery/lantern-festival.jpg';
import lanternFestival2 from '@/app/images/gallery/lantern-festival2.jpg';
import lanternFstival3 from '@/app/images/gallery/lantern-festival3.jpg';
import randomPark from '@/app/images/gallery/randomPark.jpeg';
import laFortuna from '@/app/images/gallery/la-fortuna2.jpg';
import volcanoHike from '@/app/images/gallery/volcano-hike.jpg';
import smallTown from '@/app/images/gallery/beautiful-sunset.jpg';
import emptyBeach from '@/app/images/gallery/costa-rica-drone.jpg';
import maunaKea from '@/app/images/gallery/hawaii-summit.jpg';
import oceanTidePool from '@/app/images/gallery/big-island-swim.jpg';
import blackSandBeach from '@/app/images/gallery/hawaii-blacksand-beach.jpg';
import graduation from '@/app/images/gallery/Bandanas-graduation.jpg';
import nepal from '@/app/images/gallery/nepal.jpg';
import mandir from '@/app/images/gallery/nepal-mandir.jpg';
import koriHike from '@/app/images/gallery/kori-hike.jpg';
import koriTop from '@/app/images/gallery/kori-top.jpg';
import atvRide from '@/app/images/gallery/atv.jpg';
import chiyaBari from '@/app/images/gallery/chiya-bari.jpeg'
import ghandruk from '@/app/images/gallery/Ghandruk.jpg';
import guatemala from '@/app/images/gallery/guatemala.jpg';
import guatemalaVolcanoHike from '@/app/images/gallery/guatemala-volcano.jpg';
import guatemalaHobit from '@/app/images/gallery/guatemala-hobbit.jpg';
import volcanoErupting from '@/app/images/gallery/volcano-erupting.jpg';
import reflectionLake from '@/app/images/gallery/swiss_zermatt.jpeg';
import zermatt from '@/app/images/gallery/swiss_zermatt2.jpg';
import oeschinensee from '@/app/images/gallery/swiss_oeschinensee.jpg';
import lauterbrunnen from '@/app/images/gallery/swiss_lauterbrunnen.jpg';
import murren2 from '@/app/images/gallery/swiss_murren2.jpg';
import rosenlaui from '@/app/images/gallery/swiss_rosenlaui.jpg';
import chasingWaterfall from '@/app/images/gallery/swiss_waterfall.jpg';
import stoos from '@/app/images/gallery/swiss_stoos.jpg';
import dolomites from '@/app/images/gallery/italy_dolomites.jpg';
import venice from '@/app/images/gallery/ity_venice.jpg';
import lakeComo from '@/app/images/gallery/ity_lake_como.jpg';
import florance from '@/app/images/gallery/ity_florance.jpg';
import tuscany from '@/app/images/gallery/ity_tuscany.jpg';
import capri from '@/app/images/gallery/ity_capri.jpg';
import amalfi from '@/app/images/gallery/ity_amalfi.jpg';
import rome from '@/app/images/gallery/ity_rome.jpg';
import romeOutside from '@/app/images/gallery/ity_rome_outside.jpg';
import img3 from '@/app/images/gallery/3.jpeg';
import tulum from '@/app/images/gallery/mexico_tulum.jpg';
import mexicoBirthday from '@/app/images/gallery/mexico_birthday.jpg';
import sevenWonders from '@/app/images/gallery/mexico_7wonders.jpg';
import jamaica_night_beach from '@/app/images/gallery/jamacia_beach_night.jpg';
import jamaica_east from '@/app/images/gallery/jamacia_cove.jpg';
import jamaicaFrench from '@/app/images/gallery/jamaica_french.jpg';
import jamaica_rafting from '@/app/images/gallery/jamacia_rafting.jpg';
import wvWaterfall from '@/app/images/gallery/wv_waterfall.jpg';
import sunflowerField from '@/app/images/gallery/sunflower_field.jpg';
import wvSenecaRocks from '@/app/images/gallery/wv_seneca_rocks.jpg';
import wvWaterfall2 from '@/app/images/gallery/wv_waterfall2.jpg';

interface PhotoEntry {
  src: StaticImageData;
  caption: string;
  chapter: number;
}

const chapterLabels = [
  { label: 'The year we met',   subtitle: '2019' },
  { label: 'Year one (covid)',   subtitle: '2020' },
  { label: 'Year two', subtitle: '2021' },
  { label: 'Year three', subtitle: '2022' },
  { label: 'Year four', subtitle: '2023' },
  { label: 'Year five', subtitle: '2024' },
  { label: 'Year six', subtitle: '2025' },
  { label: 'Year seven', subtitle: '2026' },
  { label: 'Year eight', subtitle: '2027' }
];

const allPhotos: PhotoEntry[] = [
  { src: howItStarted,  caption: 'Aug 27: How it all started',      chapter: 0 },
  { src: holdingHands,  caption: 'First meet',          chapter: 0 },
  { src: cleveland,  caption: 'Cleveland, OH',            chapter: 0 },
  { src: erie1,  caption: 'First getaway together',  chapter: 1 },
  { src: firstBirthdayHangout,  caption: 'First birthday hangout', chapter: 1 },
  { src: erie2,  caption: 'Random field in Erie',      chapter: 1 },
  { src: bandanasFirstBirthdayCelebration,  caption: 'Celebrating Bandana\'s birthday together for the first time ', chapter: 2 },
  { src: erie3,  caption: 'Went back to Erie',      chapter: 2 },
  { src: erie4,  caption: 'A little hike in Erie',  chapter: 2 },
  { src: firstFlight, caption: 'First flight together to Florida',        chapter: 2 },
  { src: parasailing, caption: "Parasailing", chapter: 2},
  { src: mirrorSelfie, caption: "Mirror selfie before a long drive to Sanibel Island", chapter: 2},
  { src: jetSkiing, caption: "Jet Skiing in Sanibel Island", chapter: 2},
  { src: alleghany, caption: "Short trip in Allegheny National Forest", chapter: 2},
  { src: redSandBeach, caption: "Saw the red sand beach in Maui, Hawaii", chapter: 3},
  { src: skydiving, caption: "Flew to the island of Oahu and skydived!", chapter: 3},
  { src: horseRiding, caption: "Horseriding for the first time!", chapter: 3},
  { src: kayaking, caption: "Kayaking in the ocean!", chapter: 3},
  { src: washingtonDC, caption: "Random park in Washington, DC!", chapter: 3},
  { src: macafeeKnob, caption: "Made it to the summit of McAfee Knob in Virginia", chapter: 3},
  { src: gatlinburgh, caption: "Gatlinburg, Tennessee", chapter: 3},
  { src: cooperStatePark, caption: "Coopers Rock State Forest in the fall in West Virginia!", chapter: 3},
  { src: niagaraFalls, caption: "First time visiting the Niagara Falls together!", chapter: 4},
  { src: lanternFestival, caption: "Lantern Festival 2023 in New Castle, PA", chapter: 4},
  { src: lanternFstival3, caption: "Us", chapter: 4},
  { src: lanternFestival2, caption: "Lighting it off!", chapter: 4},
  { src: randomPark, caption: "A random park in Ohio", chapter: 4},
  { src: laFortuna, caption: "La Fortuna waterfall in Costa Rica!", chapter: 4},
  { src: volcanoHike, caption: "Volcano hike", chapter: 4},
  { src: smallTown, caption: "Spent a night at a beautiful little town", chapter: 4},
  { src: emptyBeach, caption: "Had the entire beach to ourselves", chapter: 4},
  { src: maunaKea, caption: "On top of Mauna Kea - mountain taller than everest where the wind almost took Bandana with it", chapter: 5},
  { src: oceanTidePool, caption: "Swimming in a natural ocean tide pool in the big island of Hawaii", chapter: 5},
  { src: blackSandBeach, caption: "The most famous black sand beach of Hawaii", chapter: 5},
  { src: graduation, caption: "Bandana's graduation 🎉", chapter: 5},
  { src: nepal, caption:"Nepal ❤️", chapter: 5},
  { src: mandir, caption: "First mandir visit together", chapter: 5},
  { src: koriHike, caption: "Kori hike ", chapter: 5},
  { src: koriTop, caption: "Made it to the top", chapter: 5},
  { src: ghandruk, caption: "Ghandruk village", chapter: 5},
  { src: atvRide, caption: "Atv ride", chapter: 5},
  { src: chiyaBari, caption: "Chiya bari", chapter: 5},
  { src: guatemala, caption: "Guatemala 🇬🇹", chapter: 6},
  { src: guatemalaHobit, caption: "Hobbitenango", chapter: 6},
  { src: guatemalaVolcanoHike, caption: "Acatenango hike to see active Volcano", chapter: 6},
  { src: volcanoErupting, caption: "Volcano erupting! 🌋", chapter: 6},
  { src: reflectionLake, caption: "Took a little hike to see the Matterhorn mountain in Swiss", chapter: 6},
  { src: zermatt, caption: "❤️", chapter: 6},
  { src: oeschinensee, caption: "Our favorite hike of all time: Oeschinensee Lake. Camera did not do justice here.", chapter: 6},
  { src: lauterbrunnen, caption: "The iconic view of Lauterbrunnen", chapter: 6},
  { src: murren2, caption: "Got to experience what it's like to live inside your dream", chapter: 6},
  { src: chasingWaterfall, caption: "Chasing waterfalls", chapter: 6},
  { src: stoos, caption: "She was complaining on the way... but happy now :)", chapter: 6},
  { src: rosenlaui, caption: "Happy moments", chapter: 6},
  { src: dolomites, caption: "Made it to the Dolomites, Italy", chapter: 6},
  { src: img3, caption: 'Aug 27, 2025: she said yes 😌',        chapter: 6 },
  { src: venice, caption: "A moment from Venice", chapter: 6},
  { src: lakeComo, caption: "Lake como :)", chapter: 6},
  { src: florance, caption: "We really liked Florance!", chapter: 6},
  { src: tuscany, caption: "After a lot of convincing...she agreed to see the Gladiator road :)", chapter: 6},
  { src: capri, caption: "Capri Island - Don't let instagram fool you", chapter: 6},
  { src: amalfi, caption: "Strolling around amalfi coast at night", chapter: 6},
  { src: romeOutside, caption: "You know there is still kindness in the world when a stranger takes your picture :)", chapter: 6},
  { src: rome, caption: "Got lucky and saw the colosseum for free :)", chapter:6},
  { src: tulum, caption: 'Tulum, Mexico',  chapter: 7 },
  { src: mexicoBirthday, caption: "Celebrating Bandana's birthday", chapter: 7},
  { src: sevenWonders, caption: "Chichén Itzá - one of the seven wonders of the world", chapter: 7},
  { src: jamaica_night_beach, caption: "Late night swim at a local beach in Jamaica", chapter: 7},
  { src: jamaica_east, caption: "The east side of Jamaica", chapter: 7},
  { src: jamaica_rafting, caption: "Bamboo rafting", chapter: 7},
  { src: jamaicaFrench, caption: "Frenchman's Cove beach - a true hidden gem", chapter: 7},
  { src: wvWaterfall, caption: "Blackwater Falls in West Virginia", chapter: 7},
  { src: sunflowerField, caption: "We finally went to a sunflower field 🌻", chapter: 7},
  { src: wvSenecaRocks, caption: "Absolutely loved the fall version of Seneca Rocks in West Virginia!", chapter: 7},
  { src: wvWaterfall2, caption: "Discovered a new waterfall :)", chapter: 7}
];

const N = allPhotos.length;

// First photo of each chapter (-1 when a chapter has no photos yet — its tab is hidden).
const chapterStarts = chapterLabels.map((_, c) => allPhotos.findIndex((p) => p.chapter === c));

const scatter = [
  { rot: -2,   x:  0  },
  { rot:  3.5, x:  14 },
  { rot: -4.5, x: -12 },
  { rot:  1.5, x:  8  },
  { rot: -3,   x: -6  },
  { rot:  2.5, x:  16 },
  { rot: -1.5, x: -10 },
  { rot:  4,   x:  6  },
  { rot: -2.5, x: -16 },
  { rot:  1,   x:  10 },
  { rot: -3.5, x: -4  },
  { rot:  2,   x:  12 },
];

// ─── Polaroid Stack ───────────────────────────────────────────────────────────
// On phones the card is sized by screen width AND height so the next photo
// always peeks out below the current one, even on short screens.
const MOBILE_CARD_W = 'min(400px, 76vw, 46svh)';

// How many already-seen photos stay mounted under the current one (for the pile look).
const STACK_BELOW = 3;

// Render just one stack (phone OR desktop) instead of both with CSS hiding.
const DESKTOP_QUERY = '(min-width: 640px)';
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );
}

function PolaroidStack({ stackIndex, onOpen, sizes, compact }: { stackIndex: number; onOpen: (i: number) => void; sizes: string; compact?: boolean }) {
  const cardWidth = compact ? MOBILE_CARD_W : 'min(400px, 88vw)';
  const peekY = compact ? '103%' : '110%';
  return (
    <div
      className="relative w-full"
      style={{ height: compact ? `calc(${MOBILE_CARD_W} * 0.75 + 76px)` : 'min(460px, 88vw)' }}
    >
      {allPhotos.map((photo, i) => {
        // Only mount the cards around the current photo. Mounting all of them
        // decoded every photo at once (~1.9 GB) and crashed iPhone Safari,
        // which then reloaded the page over and over.
        if (i < stackIndex - STACK_BELOW || i > stackIndex + 1) return null;
        const { rot, x } = scatter[i % scatter.length];
        const stacked   = i <= stackIndex;
        const isPeek    = i === stackIndex + 1;
        const isHidden  = i > stackIndex + 1;
        // Keep peek card elevated so it animates OUT on top when scrolling back,
        // not from behind the pile. Hidden cards go to 0.
        const zIndex    = stacked ? i + 1 : isPeek ? stackIndex + 2 : 0;
        const yVal      = stacked ? '0%' : isPeek ? peekY : '300%';
        const xVal      = stacked ? x : 0;
        const rotVal    = stacked ? rot : 0;
        const clickable = stacked || isPeek;

        return (
          <motion.div
            key={i}
            animate={{ y: yVal, x: xVal }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            style={{ zIndex, position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', visibility: isHidden ? 'hidden' : 'visible' }}
          >
            <motion.div
              whileHover={clickable ? { scale: 1.04, rotate: 0, x: 0 } : {}}
              transition={{ duration: 0.2 }}
              onClick={() => clickable && onOpen(i)}
              className="bg-white shadow-2xl flex flex-col"
              style={{ padding: compact ? '10px 10px 40px 10px' : '12px 12px 52px 12px', width: cardWidth, rotate: `${rotVal}deg`, cursor: clickable ? 'pointer' : 'default' }}
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image src={photo.src} alt={photo.caption} fill sizes={sizes} className="object-cover" loading="eager" decoding="async" />
              </div>
              <p className={`text-center text-sm text-[#6B5B4E] ${compact ? 'mt-2.5 mb-0 line-clamp-2 leading-snug' : 'mt-3'}`} style={{ fontFamily: "'Lora', serif" }}>
                {photo.caption}
              </p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── Lightbox ────────────────────────────────────────────────────────────────
function Lightbox({ index, onClose, onPrev, onNext }: { index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const photo = allPhotos[index];
  const [direction, setDirection] = useState(0); // -1 = previous, 1 = next (for the slide animation)
  const SWIPE_PX = 60;
  const SWIPE_VELOCITY = 400;

  const goPrev = useCallback(() => { setDirection(-1); onPrev(); }, [onPrev]);
  const goNext = useCallback(() => { setDirection(1); onNext(); }, [onNext]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, goPrev, goNext]);

  // Preload the neighbours so swiping feels instant.
  useEffect(() => {
    for (const offset of [-1, 1]) {
      const neighbour = allPhotos[(index + offset + N) % N];
      const img = new window.Image();
      img.src = neighbour.src.src;
    }
  }, [index]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm p-6"
      style={{ minHeight: '100dvh' }}
      onClick={onClose}
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${N}`}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center w-full max-w-lg"
        style={{ maxHeight: 'calc(100dvh - 80px)' }}
      >
        <div className="bg-white shadow-2xl w-full flex flex-col overflow-hidden" style={{ padding: '12px 12px 24px 12px', minHeight: 0 }}>
          {/* Close button */}
          <div className="flex justify-end mb-2 flex-shrink-0">
            <button onClick={onClose} aria-label="Close" className="text-[#8B7355]/60 hover:text-[#3D3229] transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={{
                enter: (d: number) => ({ x: d * 70, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -70, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.16, ease: 'easeOut' }}
              drag="x"
              dragSnapToOrigin
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -SWIPE_PX || info.velocity.x < -SWIPE_VELOCITY) goNext();
                else if (info.offset.x > SWIPE_PX || info.velocity.x > SWIPE_VELOCITY) goPrev();
              }}
              className="flex flex-col cursor-grab active:cursor-grabbing"
              style={{ minHeight: 0, touchAction: 'pan-y' }}
              data-testid="lightbox-photo"
            >
              <div className="flex-1 flex items-center justify-center" style={{ minHeight: 0 }}>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  draggable={false}
                  style={{ maxWidth: '100%', maxHeight: '45vh', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block', userSelect: 'none' }}
                  sizes="(max-width: 768px) 92vw, 600px"
                />
              </div>
              <p className="text-center text-base mt-4 mb-0 flex-shrink-0 text-[#6B5B4E]" style={{ fontFamily: "'Lora', serif" }}>{photo.caption}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between w-full mt-4 px-1 flex-shrink-0">
          <button onClick={goPrev} className="flex items-center gap-1 py-2 pr-3 text-white/70 hover:text-white transition-colors text-sm">
            <ChevronLeft className="w-5 h-5" /> Prev
          </button>
          <span className="text-center text-white/40 text-sm">
            {index + 1} / {N}
            <span className="block text-[10px] text-white/30 sm:hidden">swipe to browse</span>
          </span>
          <button onClick={goNext} className="flex items-center gap-1 py-2 pl-3 text-white/70 hover:text-white transition-colors text-sm">
            Next <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Chapter Label ────────────────────────────────────────────────────────────
// Progress dots: only a window of dots is shown; the row slides so the current
// photo stays centred, and the outermost dots shrink to hint there are more.
const DOT_SLOT = 13; // px per dot (dot + gap) — also the tap target width

function ProgressDots({ stackIndex, mobile, onJump }: { stackIndex: number; mobile?: boolean; onJump: (i: number) => void }) {
  const visible = Math.min(N, mobile ? 19 : 15);
  const half = Math.floor(visible / 2);
  const start = Math.min(Math.max(stackIndex - half, 0), Math.max(0, N - visible));
  const end = start + visible - 1;

  const edgeScale = (i: number) => {
    if (start > 0 && i === start) return 0.45;
    if (start > 0 && i === start + 1) return 0.7;
    if (end < N - 1 && i === end) return 0.45;
    if (end < N - 1 && i === end - 1) return 0.7;
    return 1;
  };

  return (
    <div className={`flex ${mobile ? 'items-center justify-center gap-3' : 'flex-col items-start gap-1'}`}>
      <div
        data-gallery-dots
        className="flex-shrink-0 overflow-hidden"
        style={{ width: visible * DOT_SLOT }}
        role="group"
        aria-label="Jump to a photo"
      >
        <div
          className="flex"
          style={{ transform: `translateX(${-start * DOT_SLOT}px)`, transition: 'transform 300ms ease' }}
        >
          {allPhotos.map((photo, i) => {
            const done = i <= stackIndex;
            const isCurrent = i === stackIndex;
            const size = isCurrent ? 8 : done ? 6 : 5;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onJump(i)}
                aria-label={`Go to photo ${i + 1} of ${N}: ${photo.caption}`}
                aria-current={isCurrent ? 'true' : undefined}
                tabIndex={i >= start && i <= end ? 0 : -1}
                className="flex h-6 flex-shrink-0 cursor-pointer items-center justify-center"
                style={{ width: DOT_SLOT, touchAction: 'manipulation' }}
              >
                <span
                  className="block rounded-full"
                  style={{
                    width: size,
                    height: size,
                    backgroundColor: done ? '#8B7355' : '#D4C4B0',
                    boxShadow: isCurrent ? '0 0 0 3px rgba(139,115,85,0.18)' : 'none',
                    transform: `scale(${edgeScale(i)})`,
                    transition: 'transform 300ms ease, width 200ms ease, height 200ms ease, background-color 200ms ease',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
      <span className="text-[11px] tabular-nums text-[#8B7355]/60" aria-live="polite">
        {stackIndex + 1} / {N}
      </span>
    </div>
  );
}

// Tappable chapter tabs: a sideways-scrolling row of years on phones, a short list on desktop.
function ChapterTabs({ stackIndex, mobile, onJump }: { stackIndex: number; mobile?: boolean; onJump: (i: number) => void }) {
  const activeChapter = allPhotos[stackIndex].chapter;
  const rowRef = useRef<HTMLDivElement>(null);

  // Keep the active year tab in view on phones (scroll the row only, never the page).
  useEffect(() => {
    if (!mobile) return;
    const row = rowRef.current;
    const active = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !active) return;
    const left = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeChapter, mobile]);

  const tabs = chapterLabels
    .map((chapter, c) => ({ ...chapter, c, start: chapterStarts[c] }))
    .filter((t) => t.start >= 0);

  if (mobile) {
    return (
      <div
        ref={rowRef}
        data-gallery-dots
        className="flex gap-1.5 overflow-x-auto px-6 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ touchAction: 'pan-x', maxWidth: '100vw' }}
        role="tablist"
        aria-label="Jump to a year"
      >
        {tabs.map((t) => {
          const active = t.c === activeChapter;
          return (
            <button
              key={t.c}
              type="button"
              role="tab"
              aria-selected={active}
              aria-current={active ? 'true' : undefined}
              aria-label={`${t.label}: ${t.subtitle}`}
              onClick={() => onJump(t.start)}
              className={`flex-shrink-0 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums transition-colors ${
                active
                  ? 'border-[#8B7355] bg-[#8B7355] text-white'
                  : 'border-[#E3D6C8] bg-white/70 text-[#8B7355] active:bg-[#F1E8DE]'
              }`}
              style={{ touchAction: 'manipulation' }}
            >
              {t.subtitle}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <nav aria-label="Jump to a year" className="flex flex-col gap-0.5">
      {tabs.map((t) => {
        const active = t.c === activeChapter;
        return (
          <button
            key={t.c}
            type="button"
            aria-current={active ? 'true' : undefined}
            onClick={() => onJump(t.start)}
            className={`group flex items-center gap-2.5 rounded-lg py-1 text-left text-xs transition-colors ${
              active ? 'text-[#3D3229]' : 'text-[#8B7355]/60 hover:text-[#8B7355]'
            }`}
          >
            <span
              className={`h-px transition-all duration-300 ${active ? 'w-6 bg-[#8B7355]' : 'w-3 bg-[#D4C4B0] group-hover:w-4'}`}
              aria-hidden="true"
            />
            <span className={`tabular-nums ${active ? 'font-semibold' : ''}`}>{t.subtitle}</span>
            <span className="truncate">{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function ChapterLabel({ stackIndex, mobile, onJump }: { stackIndex: number; mobile?: boolean; onJump: (i: number) => void }) {
  const activeChapter = allPhotos[stackIndex].chapter;
  return (
    <div className={`flex flex-col ${mobile ? 'gap-1.5 items-center text-center' : 'gap-3 items-start text-left'}`}>
      {mobile && (
        <div className="mb-1 w-[calc(100%+3rem)] self-center">
          <ChapterTabs stackIndex={stackIndex} mobile onJump={onJump} />
        </div>
      )}
      <AnimatePresence mode="wait">
        <motion.div key={activeChapter} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
          <p className="text-sm sm:text-base font-bold text-[#3D3229] leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
            {chapterLabels[activeChapter].label}:{' '}
            <span className="font-normal italic">{chapterLabels[activeChapter].subtitle}</span>
          </p>
        </motion.div>
      </AnimatePresence>
      <ProgressDots stackIndex={stackIndex} mobile={mobile} onJump={onJump} />
      {!mobile && (
        <div className="mt-3 border-t border-[#E8DDD5] pt-3">
          <ChapterTabs stackIndex={stackIndex} onJump={onJump} />
        </div>
      )}
      {(!mobile || stackIndex === 0 || stackIndex === N - 1) && (
        <p className={`text-xs text-[#8B7355]/50 ${mobile ? 'mb-0' : ''}`}>
          {stackIndex < N - 1
            ? (mobile ? 'swipe up to reveal more' : 'scroll to reveal more')
            : (mobile ? 'tap a photo to view' : 'click a photo to view')}
        </p>
      )}
    </div>
  );
}

// ─── Gallery Scroller ─────────────────────────────────────────────────────────
function GalleryScroller() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const [stackIndex, setStackIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isDesktop = useIsDesktop();
  const wheelBuffer = useRef(0);
  const touchStartY = useRef(0);
  const touchActive = useRef(false);
  const lastAdvance = useRef(0); // timestamp of last advance/retreat
  const WHEEL_THRESHOLD = 340;
  const TOUCH_THRESHOLD = 65;
  const COOLDOWN_MS = 800; // min ms between photo changes

  const stackIndexRef = useRef(0);
  const jumpTimer = useRef<number | null>(null);
  const JUMP_TICK_MS = 55;
  const JUMP_MAX_TICKS = 10; // a jump of any distance takes ~0.5s

  useEffect(() => {
    stackIndexRef.current = stackIndex;
  }, [stackIndex]);

  const cancelJump = useCallback(() => {
    if (jumpTimer.current !== null) {
      window.clearInterval(jumpTimer.current);
      jumpTimer.current = null;
    }
  }, []);

  useEffect(() => cancelJump, [cancelJump]);

  // Fast-forward / rewind through the stack to the tapped dot.
  const jumpTo = useCallback((target: number) => {
    cancelJump();
    const from = stackIndexRef.current;
    if (target === from) return;
    const step = Math.max(1, Math.ceil(Math.abs(target - from) / JUMP_MAX_TICKS));
    lastAdvance.current = Date.now();

    const tick = () => {
      const cur = stackIndexRef.current;
      const next = cur < target ? Math.min(cur + step, target) : Math.max(cur - step, target);
      stackIndexRef.current = next;
      setStackIndex(next);
      if (next === target) cancelJump();
    };
    tick();
    if (stackIndexRef.current !== target) {
      jumpTimer.current = window.setInterval(tick, JUMP_TICK_MS);
    }
  }, [cancelJump]);

  const advance = useCallback(() => { cancelJump(); setStackIndex((i) => Math.min(i + 1, N - 1)); }, [cancelJump]);
  const retreat = useCallback(() => { cancelJump(); setStackIndex((i) => Math.max(i - 1, 0)); }, [cancelJump]);

  // Lock body scroll for the entire gallery page — iOS Safari requires this at
  // the document level (not just the element) to reliably block native scroll.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevPosition = document.body.style.position;
    const prevWidth = document.body.style.width;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.position = prevPosition;
      document.body.style.width = prevWidth;
    };
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (lightboxIndex !== null) return; // viewer open: don't move the stack behind it
      if (e.deltaY > 0 && stackIndex < N - 1) {
        wheelBuffer.current += e.deltaY;
        if (wheelBuffer.current >= WHEEL_THRESHOLD && Date.now() - lastAdvance.current >= COOLDOWN_MS) {
          wheelBuffer.current = 0; lastAdvance.current = Date.now(); advance();
        }
      } else if (e.deltaY < 0 && stackIndex > 0) {
        wheelBuffer.current += e.deltaY;
        if (wheelBuffer.current <= -WHEEL_THRESHOLD && Date.now() - lastAdvance.current >= COOLDOWN_MS) {
          wheelBuffer.current = 0; lastAdvance.current = Date.now(); retreat();
        }
      } else {
        wheelBuffer.current = 0;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      touchActive.current = true;
      // Don't preventDefault here — it kills click events on the nav bar.
      // The body position:fixed lock already prevents iOS native scroll.
      // Only skip tracking if the touch is on the nav itself.
      const target = e.target instanceof Element ? e.target : null;
      if (lightboxIndex !== null || target?.closest('nav') || target?.closest('[data-gallery-dots]') || target?.closest('[data-lightbox]')) {
        touchActive.current = false;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActive.current) return;
      e.preventDefault();
      const deltaY = touchStartY.current - e.touches[0].clientY;
      if (Math.abs(deltaY) < TOUCH_THRESHOLD) return;
      if (Date.now() - lastAdvance.current < COOLDOWN_MS) return;

      if (deltaY > 0 && stackIndex < N - 1) {
        // Swipe up → advance
        touchActive.current = false;
        lastAdvance.current = Date.now();
        touchStartY.current = e.touches[0].clientY;
        advance();
      } else if (deltaY < 0 && stackIndex > 0) {
        // Swipe down → retreat
        touchActive.current = false;
        lastAdvance.current = Date.now();
        touchStartY.current = e.touches[0].clientY;
        retreat();
      }
    };

    const onTouchEnd = () => { touchActive.current = false; };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [stackIndex, advance, retreat, lightboxIndex]);

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);

  return (
    <>
      <div
        ref={sectionRef}
        className="flex flex-col items-center px-6 sm:px-12"
        style={{
          minHeight: '100svh',
          paddingTop: 'clamp(0.75rem, 4vw, 5rem)',
          touchAction: 'none',
        }}
      >
        {/* Mobile: chapter label above stack — sticky so it stays visible */}
        <div className="sm:hidden w-full max-w-lg mb-3 sticky top-20 z-20 bg-[#F7F3EE] py-1">
          <ChapterLabel stackIndex={stackIndex} mobile onJump={jumpTo} />
        </div>

        {/* Desktop: side-by-side */}
        <div className="hidden sm:flex w-full max-w-4xl flex-row gap-16 items-center justify-center">
          <div className="w-52 flex-shrink-0">
            <ChapterLabel stackIndex={stackIndex} onJump={jumpTo} />
          </div>
          <div className="flex-1" style={{ minWidth: 0 }}>
            {isDesktop && (
              <PolaroidStack stackIndex={stackIndex} onOpen={openLightbox} sizes="(max-width: 640px) 88vw, 400px" />
            )}
          </div>
        </div>

        {/* Mobile: stack centered */}
        <div className="sm:hidden w-full" style={{ marginTop: stackIndex === N - 1 ? 'min(100px, 18vw)' : 0, transition: 'margin-top 0.4s ease' }}>
          {!isDesktop && (
            <PolaroidStack stackIndex={stackIndex} onOpen={openLightbox} sizes="76vw" compact />
          )}
        </div>

        {/* Spacer so peek card shows fully on mobile — hidden when all stacked */}
        {stackIndex < N - 1 && (
          <div className="sm:hidden" style={{ height: 'min(480px, 92vw)' }} />
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() => setLightboxIndex((p) => ((p ?? 0) - 1 + N) % N)}
            onNext={() => setLightboxIndex((p) => ((p ?? 0) + 1) % N)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function GalleryPage() {
  return (
    <main className="bg-[#F7F3EE] min-h-screen overflow-x-hidden">
      <Navigation />

      <section className="pt-24 md:pt-25 px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="page-subtitle mb-0 text-lg text-[#8B7355]"
        >
          Moments from our journey together
        </motion.p>
      </section>

      <GalleryScroller />
    </main>
  );
}
