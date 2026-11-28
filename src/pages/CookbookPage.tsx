import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Beef,
  BookOpen,
  CakeSlice,
  ChefHat,
  Clock,
  CreditCard,
  Leaf,
  Lightbulb,
  ListChecks,
  Sparkles,
  Timer,
  Users,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { getCookbookBySlug } from '../data/cookbooks';
import { getRecipesByCookbook } from '../data/recipes';
import type { Recipe } from '../types/domain';
import { formatTime, formatTotalMinutes } from '../utils/formatters';
import { RecipeImage } from '../components/cookbook/RecipeImage';

interface CookbookLocationState {
  unlockedBy?: 'uid-mapping';
  source?: 'esp32-rfid';
  uid?: string | null;
}

type RecipeFilter = 'all' | 'fast' | 'timers';

const BOOK_MARKS: Record<string, LucideIcon> = {
  'cocina-vegana': Leaf,
  'carnes-frias': Beef,
  postres: CakeSlice,
  'cocina-rapida': Zap,
};

export function CookbookPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const state = (location.state as CookbookLocationState | null) ?? null;

  const cookbook = slug ? getCookbookBySlug(slug) : undefined;
  const recipes = slug ? getRecipesByCookbook(slug) : [];

  const [filter, setFilter] = useState<RecipeFilter>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  if (!cookbook) {
    return (
      <main className="flex min-h-[75dvh] flex-col items-center justify-center bg-[#f7f3ea] px-6 text-center text-[#24352e]">
        <p className="text-4xl">📖</p>
        <h1 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-[#203b32]">
          Libro no encontrado
        </h1>
        <p className="mt-1 text-sm text-[#5d6e64]">
          La ruta <code className="font-mono">/book/{slug}</code> no corresponde a ningún libro
          registrado.
        </p>
        <Link
          to="/scan"
          className="mt-5 inline-flex h-12 items-center gap-2 rounded-2xl bg-[#203b32] px-5 text-sm font-semibold text-[#fbf8f0]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al lector
        </Link>
      </main>
    );
  }

  const BookMark = BOOK_MARKS[cookbook.slug] ?? BookOpen;

  const filteredRecipes = recipes.filter((recipe) => {
    if (filter === 'fast') {
      return recipe.prepMinutes + recipe.cookMinutes <= 15;
    }
    if (filter === 'timers') {
      return recipe.steps.some((step) => Boolean(step.timerSeconds));
    }
    return true;
  });

  const fastCount = recipes.filter((r) => r.prepMinutes + r.cookMinutes <= 15).length;
  const timerRecipesCount = recipes.filter((r) => r.steps.some((s) => Boolean(s.timerSeconds))).length;

  return (
    <main className="min-h-dvh bg-[#f7f3ea] pb-8 text-[#24352e]">
      {/* Rich Editorial Cookbook Header */}
      <header
        className={`relative overflow-hidden rounded-b-[2.25rem] border-b border-white/25 bg-gradient-to-br ${cookbook.accentBg} px-4 pt-5 pb-6 text-white shadow-[0_20px_40px_-24px_rgba(20,32,25,0.75)]`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.28),transparent_42%),linear-gradient(150deg,transparent_50%,rgba(15,20,18,0.22))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 text-[9.5rem] leading-none opacity-[0.14]"
        >
          {cookbook.emoji}
        </div>

        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/scan"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-sm active:scale-95"
              aria-label="Volver al lector"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>

            {state?.unlockedBy ? (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/20 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm"
              >
                <CreditCard className="h-3.5 w-3.5" />
                {`Tarjeta S50 · ${state.uid ?? 'RFID'}`}
              </motion.span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                <BookOpen className="h-3.5 w-3.5" />
                {recipes.length} recetas
              </span>
            )}
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.25rem] border border-white/35 bg-white/15 shadow-inner backdrop-blur-sm">
              <BookMark className="h-7 w-7" strokeWidth={1.8} />
            </span>
            <div>
              <h1 className="text-[1.6rem] leading-tight font-semibold tracking-[-0.04em]">
                {cookbook.title}
              </h1>
              <p className="mt-0.5 text-xs font-medium text-white/85">{cookbook.subtitle}</p>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-white/90">{cookbook.description}</p>

          {/* Cookbook editorial tags */}
          {cookbook.highlights && cookbook.highlights.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {cookbook.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-xs"
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  {item}
                </span>
              ))}
            </div>
          )}

          {/* Cookbook summary metrics bar */}
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-black/15 p-3 backdrop-blur-xs">
            <div>
              <p className="text-[10px] font-medium tracking-wide text-white/70 uppercase">
                Ideal para
              </p>
              <p className="mt-0.5 text-xs font-semibold text-white">
                {cookbook.idealFor ?? 'Cocina diaria'}
              </p>
            </div>
            <div className="border-l border-white/15 pl-3">
              <p className="text-[10px] font-medium tracking-wide text-white/70 uppercase">
                Tiempo promedio
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-white">
                <Clock className="h-3.5 w-3.5 text-white/85" />
                {cookbook.timeRange ?? '10–20 min'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Bar + 2-Column Recipe Photo Grid */}
      <section className="px-4 pt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold tracking-[-0.025em] text-[#203b32]">
            Recetas del libro
          </h2>
          <span className="text-[11px] font-medium text-[#6d7c73]">
            Toca una foto para abrir
          </span>
        </div>

        {/* Quick filter pills */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
              filter === 'all'
                ? 'bg-[#203b32] text-[#fbf8f0]'
                : 'border border-[#ded6c8] bg-[#fbf8f0] text-[#52645a]'
            }`}
          >
            Todas ({recipes.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('fast')}
            className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
              filter === 'fast'
                ? 'bg-[#203b32] text-[#fbf8f0]'
                : 'border border-[#ded6c8] bg-[#fbf8f0] text-[#52645a]'
            }`}
          >
            ≤ 15 min ({fastCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('timers')}
            className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
              filter === 'timers'
                ? 'bg-[#203b32] text-[#fbf8f0]'
                : 'border border-[#ded6c8] bg-[#fbf8f0] text-[#52645a]'
            }`}
          >
            Con timer ({timerRecipesCount})
          </button>
        </div>

        {/* 2-Column Visual Grid */}
        <div className="mt-3.5 grid grid-cols-2 gap-3.5">
          {filteredRecipes.map((recipe) => {
            const timerCount = recipe.steps.filter((step) => Boolean(step.timerSeconds)).length;

            return (
              <motion.article
                key={recipe.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="group overflow-hidden rounded-[1.4rem] border border-[#ded6c8] bg-[#fbf8f0] shadow-[0_12px_26px_-20px_rgba(32,59,50,0.45)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  className="flex h-full w-full flex-col text-left active:scale-[0.985]"
                >
                  {/* Recipe Photo Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <RecipeImage
                      src={recipe.imageUrl}
                      alt={recipe.title}
                      fallbackEmoji={cookbook.emoji}
                      fallbackGradient={cookbook.accentBg}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                    />

                    {recipe.tag && (
                      <span className="absolute top-2 left-2 rounded-full bg-[#203b32]/85 px-2 py-0.5 text-[10px] font-semibold text-[#fbf8f0] backdrop-blur-xs">
                        {recipe.tag}
                      </span>
                    )}

                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                      <Clock className="h-2.5 w-2.5 text-[#f2c08d]" />
                      {formatTotalMinutes(recipe.prepMinutes, recipe.cookMinutes)}
                    </span>
                  </div>

                  {/* Recipe Card Content */}
                  <div className="flex flex-1 flex-col p-3">
                    <h3 className="line-clamp-2 text-[13px] leading-snug font-semibold tracking-[-0.015em] text-[#203b32]">
                      {recipe.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5d6e64]">
                      {recipe.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2.5 text-[10px] font-semibold text-[#6d7c73]">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3 text-[#bd7950]" />
                        {recipe.defaultServings} porc.
                      </span>

                      {timerCount > 0 ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#f4ead7] px-2 py-0.5 text-[#9c5a2c]">
                          <Timer className="h-2.5 w-2.5" />
                          {timerCount}
                        </span>
                      ) : (
                        <span>{recipe.steps.length} pasos</span>
                      )}
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Detailed Recipe Preview Bottom Sheet */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Cerrar receta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-[#15241e]/60 backdrop-blur-[2px]"
            />

            <motion.section
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 290 }}
              className="relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[2rem] bg-[#fbf8f0] text-[#24352e] shadow-2xl"
            >
              {/* Hero Photo */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                <RecipeImage
                  src={selectedRecipe.imageUrl}
                  alt={selectedRecipe.title}
                  fallbackEmoji={cookbook.emoji}
                  fallbackGradient={cookbook.accentBg}
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15241e]/80 via-transparent to-black/25"
                />

                <button
                  type="button"
                  onClick={() => setSelectedRecipe(null)}
                  aria-label="Cerrar detalle de receta"
                  className="absolute top-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute right-4 bottom-3.5 left-4 text-white">
                  {selectedRecipe.tag && (
                    <span className="inline-block rounded-full bg-[#d59a61] px-2.5 py-0.5 text-[10px] font-semibold text-[#1d2e27]">
                      {selectedRecipe.tag}
                    </span>
                  )}
                  <h2 className="mt-1 text-xl leading-tight font-semibold tracking-[-0.03em]">
                    {selectedRecipe.title}
                  </h2>
                </div>
              </div>

              {/* Scrollable Recipe Content */}
              <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <p className="text-xs leading-relaxed text-[#52645a]">
                  {selectedRecipe.description}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-2xl border border-[#e5ddd0] bg-[#f7f3ea] p-2.5 text-center">
                    <Clock className="mx-auto h-4 w-4 text-[#bd7950]" />
                    <p className="mt-1 text-xs font-semibold text-[#203b32]">
                      {formatTotalMinutes(selectedRecipe.prepMinutes, selectedRecipe.cookMinutes)}
                    </p>
                    <p className="text-[10px] text-[#6d7c73]">Tiempo total</p>
                  </div>
                  <div className="rounded-2xl border border-[#e5ddd0] bg-[#f7f3ea] p-2.5 text-center">
                    <Users className="mx-auto h-4 w-4 text-[#bd7950]" />
                    <p className="mt-1 text-xs font-semibold text-[#203b32]">
                      {selectedRecipe.defaultServings} porc.
                    </p>
                    <p className="text-[10px] text-[#6d7c73]">Porciones</p>
                  </div>
                  <div className="rounded-2xl border border-[#e5ddd0] bg-[#f7f3ea] p-2.5 text-center">
                    <ChefHat className="mx-auto h-4 w-4 text-[#bd7950]" />
                    <p className="mt-1 text-xs font-semibold text-[#203b32]">
                      {selectedRecipe.difficulty}
                    </p>
                    <p className="text-[10px] text-[#6d7c73]">Dificultad</p>
                  </div>
                </div>

                {/* Ingredients */}
                <div className="rounded-2xl border border-[#e5ddd0] bg-[#f7f3ea] p-4">
                  <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#203b32] uppercase">
                    <ListChecks className="h-4 w-4 text-[#bd7950]" />
                    Ingredientes ({selectedRecipe.ingredients.length})
                  </h3>
                  <ul className="mt-3 divide-y divide-[#e8e0d2] text-xs">
                    {selectedRecipe.ingredients.map((ing) => (
                      <li key={ing.id} className="flex items-center justify-between gap-3 py-2">
                        <span className="text-[#35473f]">{ing.name}</span>
                        <span className="shrink-0 font-semibold text-[#203b32]">
                          {ing.quantity} {ing.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Steps */}
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#203b32] uppercase">
                    Preparación ({selectedRecipe.steps.length} pasos)
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {selectedRecipe.steps.map((step) => (
                      <li
                        key={step.order}
                        className="rounded-2xl border border-[#e5ddd0] bg-white/80 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#203b32]">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#203b32] text-[11px] text-[#fbf8f0]">
                              {step.order}
                            </span>
                            {step.title}
                          </span>
                          {step.timerSeconds && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#f4ead7] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#9c5a2c]">
                              <Timer className="h-3 w-3" />
                              {formatTime(step.timerSeconds)}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#4f6057]">
                          {step.instruction}
                        </p>
                        {step.tip && (
                          <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-[#f7f3ea] px-3 py-2 text-[11px] text-[#5c6d63]">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#bd7950]" />
                            <span>{step.tip}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
