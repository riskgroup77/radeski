import { useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { m, AnimatePresence } from 'motion/react';
import type { Locale, ServiceCategory } from '../types';
import { DICTIONARY, SERVICE_CATEGORIES } from '../data';
import { MEDIA_AREA_HASH_PREFIX, parseMediaAreaHash, videoAreaGroups } from '../utils/mediaNavGroups';
import { useMenuHashScroll } from '../hooks/useMenuHashScroll';
import type { ClinicVideo } from '../data/sitePagesContent';
import VideoPosterCard from './VideoPosterCard';
import ClinicVideoModal from './ClinicVideoModal';

interface VideosPageProps {
  locale: Locale;
  dictionary?: Record<string, string>;
  videos: ClinicVideo[];
  loading?: boolean;
  /** Services areas: the videos can be shown one area at a time, like the header Videos menu. */
  serviceCategories?: ServiceCategory[];
}

export default function VideosPage({
  locale,
  dictionary,
  videos,
  loading = false,
  serviceCategories,
}: VideosPageProps) {
  const d = dictionary || DICTIONARY[locale];
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const activeVideo = videos.find((video) => video.id === activeVideoId) ?? null;
  const location = useLocation();
  const navigate = useNavigate();
  const filterRef = useRef<HTMLDivElement>(null);
  const { markOwnHashChange } = useMenuHashScroll(filterRef);

  // The same areas as the header Videos menu: Services areas that have videos, then clinic life.
  const areaGroups = useMemo(
    () =>
      videoAreaGroups(
        videos,
        locale,
        serviceCategories && serviceCategories.length > 0 ? serviceCategories : SERVICE_CATEGORIES,
      ),
    [videos, locale, serviceCategories],
  );
  // /uz/videos#soha-trihologiya-centr-lechenie-volos shows one area (header Videos menu).
  const hashArea = parseMediaAreaHash(location.hash);
  const activeGroup = areaGroups.find((group) => group.id === hashArea) ?? null;
  const shownVideos = useMemo(() => {
    if (!activeGroup) return videos;
    const ids = new Set(activeGroup.items.map((item) => item.id));
    return videos.filter((video) => ids.has(video.id));
  }, [videos, activeGroup]);

  const selectArea = (areaId: string | null) => {
    markOwnHashChange();
    navigate(
      { pathname: location.pathname, search: location.search, hash: areaId ? `${MEDIA_AREA_HASH_PREFIX}${areaId}` : '' },
      { replace: true },
    );
  };

  const chipClass = (active: boolean) =>
    `px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
      active
        ? 'bg-brand-gold text-white shadow-sm'
        : 'bg-brand-offwhite border border-brand-sectiongray text-brand-text-secondary hover:border-brand-gold/40'
    }`;

  return (
    <section id="videos-page" className="py-16 bg-brand-white min-h-screen">
      <div className="site-container">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase py-1 px-3 bg-brand-gold-light/10 rounded-full">
            {d.navVideos}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-text-primary mt-3 tracking-tight">
            {d.videosTitle}
          </h1>
          <p className="text-brand-text-muted mt-4 text-sm sm:text-base leading-relaxed">
            {d.videosDesc}
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-brand-text-muted text-sm">
            {locale === 'uz' ? 'Videolar yuklanmoqda...' : locale === 'ru' ? 'Загрузка видео...' : 'Loading videos...'}
          </div>
        ) : videos.length === 0 ? (
          <div className="py-16 text-center text-brand-text-muted text-sm leading-relaxed">
            {locale === 'uz'
              ? 'Hozircha klinika videolari joylashtirilmagan.'
              : locale === 'ru'
                ? 'Видео клиники пока не добавлены.'
                : 'Clinic videos have not been added yet.'}
          </div>
        ) : (
          <>
          <div
            ref={filterRef}
            className="scroll-mt-[calc(var(--app-header-compact-h,80px)+1rem)] flex flex-wrap justify-center gap-2 mb-6 sm:mb-8"
          >
            <button type="button" onClick={() => selectArea(null)} className={chipClass(!activeGroup)}>
              {locale === 'uz' ? 'Barchasi' : locale === 'ru' ? 'Все' : 'All'} · {videos.length}
            </button>
            {areaGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => selectArea(group.id)}
                className={chipClass(activeGroup?.id === group.id)}
                aria-pressed={activeGroup?.id === group.id}
              >
                {group.label} · {group.items.length}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
            {shownVideos.map((video, index) => (
              <m.article
                key={video.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 12) * 0.04 }}
                className="group"
              >
                <VideoPosterCard video={video} locale={locale} onOpen={(item) => setActiveVideoId(item.id)} />
              </m.article>
            ))}
          </div>
          </>
        )}

        {!loading && videos.length > 0 && (
          <p className="mt-8 text-center text-xs text-brand-text-muted max-w-2xl mx-auto leading-relaxed">
            {locale === 'uz'
              ? 'Videolar tanishuv maqsadida joylashtirilgan. Aniq davolash rejasi shifokor ko‘rigida belgilanadi.'
              : locale === 'ru'
                ? 'Видео размещены в ознакомительных целях. Точный план лечения определяется на приёме.'
                : 'Videos are for reference. Exact treatment plans are set at consultation.'}
          </p>
        )}
      </div>

      <AnimatePresence>
        {activeVideo ? (
          <ClinicVideoModal
            video={activeVideo}
            locale={locale}
            dictionary={d}
            onClose={() => setActiveVideoId(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
