import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Beef,
  BookOpen,
  CakeSlice,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  CreditCard,
  Leaf,
  Radio,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { COOKBOOKS, getCookbookBySlug } from '../data/cookbooks';
import { RECIPES, getRecipesByCookbook } from '../data/recipes';
import { useCardStore } from '../store/useCardStore';
import type { BridgeStatus } from '../hooks/useNfcReader';

interface HomePageProps {
  bridgeStatus: BridgeStatus;
  nfcMessage: string | null;
  nfcError: string | null;
}

const BOOK_MARKS: Record<string, LucideIcon> = {
  'cocina-vegana': Leaf,
  'carnes-frias': Beef,
  postres: CakeSlice,
  'cocina-rapida': Zap,
};

export function HomePage({ bridgeStatus, nfcMessage, nfcError }: HomePageProps) {
  const mappings = useCardStore((state) => state.mappings);
  const lastUnlockedSlug = useCardStore((state) => state.lastUnlockedSlug);
  const lastBook = lastUnlockedSlug ? getCookbookBySlug(lastUnlockedSlug) : undefined;
  const reduceMotion = useReducedMotion();

  const [booksOpen, setBooksOpen] = useState(false);

  const isEsp32Ready = bridgeStatus === 'connected';
  const totalLinkedCards = Object.keys(mappings).length;

  const countCardsForBook = (slug: string) =>
    Object.values(mappings).filter((mapping) => mapping.cookbookSlug === slug).length;

  const LastBookMark = lastBook ? BOOK_MARKS[lastBook.slug] ?? BookOpen : BookOpen;

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#f7f3ea] px-4 pt-6 pb-6 text-[#24352e]">
      {/* Warm ambient background orbs matching WelcomePage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-[#e6b885]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[42%] -left-24 h-60 w-60 rounded-full bg-[#a8b9a8]/25 blur-3xl"
      />

      <div className="relative z-10">
        {/* Top editorial brand header */}
        <header className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 active:opacity-80">
            <img
              src="/chefcard-logo.svg"
              alt=""
              className="h-9 w-9 drop-shadow-xs"
            />
            <div>
              <h1 className="text-[1.15rem] leading-none font-semibold tracking-[-0.035em] text-[#203b32]">
                ChefCard
              </h1>
              <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#6d7c73] uppercase">
                Estación RFID
              </p>
            </div>
          </Link>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
              isEsp32Ready
                ? 'border-[#c4d8cb] bg-[#e8f1eb] text-[#203b32]'
                : 'border-[#e3cda9] bg-[#f4ead7] text-[#7c4d25]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isEsp32Ready ? 'animate-pulse bg-emerald-600' : 'bg-[#bd7950]'
              }`}
            />
            {isEsp32Ready ? 'Puente activo' : 'Sin puente'}
          </span>
        </header>

        {/* Signature Botanical-Leather RFID Scanner Pad */}
        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Lector RFID"
          className="relative mt-5 overflow-hidden rounded-[2rem] border border-[#40584c] bg-gradient-to-br from-[#334b40] via-[#263d33] to-[#1e332b] text-[#fbf8f0] shadow-[0_24px_46px_-24px_rgba(20,32,25,0.75)]"
        >
          {/* Decorative stitched inner frame & ambient sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[0.55rem] rounded-[1.55rem] border border-dashed border-white/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(213,154,97,0.18),transparent_58%)]"
          />

          <div className="relative px-5 pt-5 pb-4">
            {/* Top hardware micro-bar */}
            <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-white/65 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-[#d59a61]" strokeWidth={1.8} />
                ESP32 · RC522
              </span>
              <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-mono text-[10px] tracking-normal text-[#f2dfca]">
                13.56 MHz
              </span>
            </div>

            {/* Center circular sensor target */}
            <div className="flex flex-col items-center pt-5 pb-3 text-center">
              <div className="relative flex h-32 w-32 items-center justify-center">
                {isEsp32Ready && !reduceMotion && (
                  <>
                    <motion.span
                      initial={{ scale: 0.72, opacity: 0.55 }}
                      animate={{ scale: 1.38, opacity: 0 }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border border-[#d59a61]/70"
                    />
                    <motion.span
                      initial={{ scale: 0.72, opacity: 0.4 }}
                      animate={{ scale: 1.2, opacity: 0 }}
                      transition={{ duration: 2.2, delay: 0.75, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border border-[#fbf8f0]/40"
                    />
                  </>
                )}

                {/* Outer static sensor ring */}
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xs">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-[1.35rem] border transition-all ${
                      isEsp32Ready
                        ? 'border-[#e7ba8c]/50 bg-gradient-to-br from-[#d59a61] to-[#b56f42] text-[#fbf8f0] shadow-[0_12px_28px_-10px_rgba(213,154,97,0.75)]'
                        : 'border-white/15 bg-white/10 text-[#d59a61]'
                    }`}
                  >
                    <Radio className="h-7 w-7" strokeWidth={1.9} />
                  </div>
                </div>
              </div>

              <h2 className="mt-2 text-[1.3rem] leading-tight font-semibold tracking-[-0.035em] text-[#fbf8f0]">
                {isEsp32Ready ? 'Acerca tu tarjeta S50' : 'Conecta el puente RFID'}
              </h2>
              <p className="mt-1.5 max-w-[16.5rem] text-xs leading-relaxed text-white/75">
                {isEsp32Ready
                  ? 'Coloca una tarjeta física sobre el módulo RC522 para abrir su recetario al instante.'
                  : 'Ejecuta pnpm dev en tu computadora y conecta este celular y el ESP32 al mismo Wi-Fi.'}
              </p>

              {/* Inline live alert / message */}
              {nfcError && (
                <p className="mt-3.5 w-full rounded-2xl border border-red-300/25 bg-red-500/15 px-3.5 py-2 text-xs font-medium text-red-100">
                  {nfcError}
                </p>
              )}

              {!nfcError && nfcMessage && (
                <p className="mt-3.5 w-full rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-[#fbf8f0]/90">
                  {nfcMessage}
                </p>
              )}
            </div>
          </div>

          {/* Lower leather-pocket footer bar matching WelcomePage wallet */}
          <div className="relative flex items-center justify-between border-t border-white/10 bg-gradient-to-b from-[#30473c]/95 to-[#23372e] px-5 py-3">
            <div className="flex items-center gap-2 text-[11px] text-white/80">
              <span
                className={`h-2 w-2 rounded-full ${
                  isEsp32Ready ? 'bg-emerald-400' : 'bg-[#d59a61]'
                }`}
              />
              <span>
                {totalLinkedCards === 0
                  ? 'Sin tarjetas vinculadas aún'
                  : `${totalLinkedCards} ${totalLinkedCards === 1 ? 'tarjeta vinculada' : 'tarjetas vinculadas'}`}
              </span>
            </div>

            <Link
              to="/cards"
              className="inline-flex min-h-9 items-center gap-1 rounded-xl bg-white/10 px-3 text-[11px] font-semibold text-[#f3dfc7] transition hover:bg-white/15 active:scale-95"
            >
              <span>{isEsp32Ready ? 'Configurar' : 'Ver guía'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.section>

        {/* Last unlocked cookbook shortcut */}
        {lastBook && (
          <section className="mt-5">
            <p className="mb-2 px-1 text-[10px] font-semibold tracking-[0.18em] text-[#6d7c73] uppercase">
              Último recetario abierto
            </p>
            <Link
              to={`/book/${lastBook.slug}`}
              className="flex items-center justify-between rounded-[1.45rem] border border-[#ded6c8] bg-[#fbf8f0] p-3.5 shadow-[0_10px_24px_-20px_rgba(32,59,50,0.45)] transition active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${lastBook.accentBg} text-white shadow-xs`}
                >
                  <LastBookMark className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-[-0.02em] text-[#203b32]">
                    {lastBook.title}
                  </p>
                  <p className="text-xs text-[#5d6e64]">{lastBook.subtitle}</p>
                </div>
              </div>
              <ChevronRight className="h-4.5 w-4.5 text-[#bd7950]" />
            </Link>
          </section>
        )}

        {/* Collapsible "Libros de cocina" drawer section */}
        <section className="mt-5" aria-label="Libros de cocina">
          <div className="overflow-hidden rounded-[1.65rem] border border-[#ded6c8] bg-[#fbf8f0] shadow-[0_12px_28px_-22px_rgba(32,59,50,0.45)]">
            <button
              type="button"
              onClick={() => setBooksOpen((prev) => !prev)}
              aria-expanded={booksOpen}
              aria-controls="cookbooks-collapsible-panel"
              className="flex min-h-[4.25rem] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#f4eee2]/70 active:bg-[#efe6d6]/70"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#203b32] text-[#fbf8f0] shadow-xs">
                  <BookOpen className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="text-[15px] font-semibold tracking-[-0.025em] text-[#203b32]">
                    Libros de cocina
                  </h2>
                  <p className="text-[11px] text-[#5d6e64]">
                    {COOKBOOKS.length} recetarios · {RECIPES.length} recetas fáciles
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {!booksOpen && (
                  <div className="flex -space-x-1.5" aria-hidden="true">
                    {COOKBOOKS.map((book) => (
                      <span
                        key={book.slug}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#fbf8f0] bg-gradient-to-br ${book.accentBg} text-[11px] shadow-2xs`}
                      >
                        {book.emoji}
                      </span>
                    ))}
                  </div>
                )}
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ded6c8] bg-[#f7f3ea] text-[#203b32]">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      booksOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {booksOpen && (
                <motion.div
                  id="cookbooks-collapsible-panel"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-[#e5ddd0]"
                >
                  <div className="p-4 pt-3.5">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-[11px] font-medium text-[#5d6e64]">
                        Abre un libro directo o usa tu tarjeta RFID
                      </p>
                      <Link
                        to="/cards"
                        className="text-[11px] font-semibold text-[#bd7950] hover:text-[#9c5f3b]"
                      >
                        Tarjetas →
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {COOKBOOKS.map((book) => {
                        const recipeCount = getRecipesByCookbook(book.slug).length;
                        const linkedCards = countCardsForBook(book.slug);
                        const Mark = BOOK_MARKS[book.slug] ?? BookOpen;

                        return (
                          <Link
                            key={book.slug}
                            to={`/book/${book.slug}`}
                            className={`group relative flex min-h-[9.5rem] flex-col justify-between overflow-hidden rounded-[1.45rem] border border-white/30 bg-gradient-to-br ${book.accentBg} p-3.5 text-white shadow-[0_14px_26px_-18px_rgba(20,32,25,0.7)] transition-transform active:scale-[0.97]`}
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.26),transparent_42%)]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-2 -bottom-4 text-6xl leading-none opacity-[0.16]"
                            >
                              {book.emoji}
                            </div>

                            <div className="relative flex items-start justify-between">
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-xs">
                                <Mark className="h-4.5 w-4.5" strokeWidth={1.8} />
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                                <CreditCard className="h-3 w-3" />
                                {linkedCards}
                              </span>
                            </div>

                            <div className="relative mt-4">
                              <h3 className="text-[13.5px] leading-snug font-semibold tracking-[-0.02em]">
                                {book.title}
                              </h3>
                              <div className="mt-1.5 flex items-center gap-2 text-[10px] font-medium text-white/85">
                                <span>{recipeCount} recetas</span>
                                {book.timeRange && (
                                  <>
                                    <span>·</span>
                                    <span className="inline-flex items-center gap-0.5">
                                      <Clock className="h-2.5 w-2.5" />
                                      {book.timeRange}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </main>
  );
}
