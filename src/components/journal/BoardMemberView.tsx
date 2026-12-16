import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, ExternalLink, Users } from 'lucide-react';
import type { Locale } from '../../types';
import { DICTIONARY } from '../../data';
import { pagePath } from '../../routing/paths';
import { JOURNAL_BOARD, JOURNAL_COUNTRY_NAMES } from '../../data/journal/journalBoard';
import { JOURNAL_BOARD_PROFILES, type JournalProfilePublication, type JournalProfileStep } from '../../data/journal/journalBoardProfiles';
import { CURRENT_JOURNAL_ISSUE } from '../../data/journal/journalContent';
import type { JournalBoardMember, L3 } from '../../data/journal/journalTypes';
import { JOURNAL_NAME, journalBoardPath, journalPath } from '../../data/journal/journalRoutes';
import { ArticleRow, AsideBox, Crumbs, HeroShell, J, Masthead, SectionLabel, serif } from './JournalParts';
import { UI, boardRole } from './journalUi';

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="border bg-white p-5 sm:p-8" style={{ borderColor: J.line }} aria-labelledby={id}>
      <h2 id={id} className={`${serif} mb-5 text-xl sm:text-2xl`} style={{ color: J.ink }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Timeline({ steps, locale }: { steps: JournalProfileStep[]; locale: Locale }) {
  return (
    <ol className="border-l-2 pl-5" style={{ borderColor: J.goldBorder }}>
      {steps.map((step, index) => (
        <li key={index} className="relative pb-5 last:pb-0">
          <span
            aria-hidden
            className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 bg-white"
            style={{ borderColor: J.gold }}
          />
          {step.years ? (
            <p className="text-[13px] font-bold" style={{ color: J.goldText }}>
              {step.years.endsWith('–') ? `${step.years.slice(0, -1)} – ${UI.present[locale]}` : step.years}
            </p>
          ) : null}
          <p className="text-[15px] leading-relaxed text-[#2F2F2F]">{step.text[locale]}</p>
        </li>
      ))}
    </ol>
  );
}

function Publications({ items }: { items: JournalProfilePublication[] }) {
  const sorted = [...items].sort((a, b) => b.year - a.year);
  return (
    <ol>
      {sorted.map((item) => (
        <li key={item.title} className="grid gap-x-5 gap-y-1 border-t py-4 sm:grid-cols-[52px_1fr]" style={{ borderColor: J.line }}>
          <span className={`${serif} text-[15px]`} style={{ color: J.goldText }}>
            {item.year}
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-snug text-[#1A1A1A]">{item.title}</p>
            <p className="mt-1 text-[13px] text-[#6B6B6B]">{item.source}</p>
            {item.doi ? (
              <a
                href={`https://doi.org/${item.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 break-all text-[12.5px] font-semibold hover:underline"
                style={{ color: J.goldText }}
              >
                DOI: {item.doi} <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

function BulletList({ items, locale }: { items: L3[]; locale: Locale }) {
  return (
    <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#2F2F2F]">
      {items.map((item) => (
        <li key={item.en} className="flex gap-2.5">
          <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: J.gold }} aria-hidden />
          <span>{item[locale]}</span>
        </li>
      ))}
    </ul>
  );
}

function NeighbourLink({ member, locale, side }: { member: JournalBoardMember; locale: Locale; side: 'prev' | 'next' }) {
  const next = side === 'next';
  return (
    <Link
      to={journalBoardPath(locale, member.id)}
      className={`group flex items-center gap-4 border bg-white p-4 transition-colors hover:border-[#86662A] ${next ? 'flex-row-reverse text-right sm:col-start-2' : ''}`}
      style={{ borderColor: J.line }}
    >
      <img src={member.photo} alt={member.name[locale]} width={200} height={250} loading="lazy" decoding="async" className="h-[60px] w-[48px] shrink-0 object-cover" />
      <span className="min-w-0">
        <span
          className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] ${next ? 'justify-end' : ''}`}
          style={{ color: J.goldText }}
        >
          {next ? null : <ArrowLeft className="h-3.5 w-3.5" aria-hidden />}
          {next ? UI.nextMember[locale] : UI.prevMember[locale]}
          {next ? <ArrowRight className="h-3.5 w-3.5" aria-hidden /> : null}
        </span>
        <span className="mt-1 block text-[14px] font-semibold leading-snug text-[#1A1A1A] group-hover:text-[#86662A]">{member.name[locale]}</span>
      </span>
    </Link>
  );
}

/** Host name of a source link, as readers know the site. */
function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

/** /journal/board/{id}: profile of an editorial board member. */
export default function BoardMemberView({ locale, member }: { locale: Locale; member: JournalBoardMember }) {
  const d = DICTIONARY[locale] as Record<string, string>;
  const profile = JOURNAL_BOARD_PROFILES[member.id];
  const issue = CURRENT_JOURNAL_ISSUE;
  const papers = issue.articles.filter((article) => profile?.papers?.includes(article.order));
  const index = JOURNAL_BOARD.findIndex((item) => item.id === member.id);
  const prev = JOURNAL_BOARD[index - 1];
  const next = JOURNAL_BOARD[index + 1];
  const otherNames = [member.name.uz, member.name.ru, member.name.en].filter((name) => name !== member.name[locale]);

  return (
    <div className="bg-[#F8F8F8] pb-16">
      <HeroShell>
        <Crumbs
          items={[
            { label: d.navHome, href: pagePath(locale, 'home') },
            { label: JOURNAL_NAME, href: journalPath(locale) },
            { label: member.name[locale] },
          ]}
        />
        <div className="grid items-start gap-6 sm:grid-cols-[180px_1fr] sm:gap-9">
          <img
            src={member.photo}
            alt={member.name[locale]}
            width={200}
            height={250}
            decoding="async"
            className="h-[200px] w-[160px] object-cover shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:h-[225px] sm:w-[180px]"
            style={{ borderTop: `4px solid ${J.gold}` }}
          />
          <div className="min-w-0">
            <Masthead locale={locale} compact />
            <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: J.goldLight }}>
              {boardRole(member, locale)}
            </p>
            <h1 className={`${serif} mt-2 text-[26px] leading-tight sm:text-4xl`}>{member.name[locale]}</h1>
            <p className="mt-2 text-[13px] text-white/65">{otherNames.join(' · ')}</p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/90">{member.position[locale]}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-sm border border-white/30 px-2.5 py-1 text-[12px] font-semibold text-white/90">
                {JOURNAL_COUNTRY_NAMES[member.country][locale]}
              </span>
              {member.orcid ? (
                <a
                  href={`https://orcid.org/${member.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/30 px-2.5 py-1 text-[12px] font-semibold text-white/90 hover:bg-white/10"
                >
                  ORCID {member.orcid} <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </HeroShell>

      {profile?.figures ? (
        <div className="border-b bg-white" style={{ borderColor: J.line }}>
          <dl className="site-container flex flex-wrap justify-center gap-x-12 gap-y-4 py-5">
            {profile.figures.map((figure) => (
              <div key={figure.label.en} className="flex flex-col-reverse text-center">
                <dt className="mt-0.5 text-[12px] font-medium text-[#6B6B6B]">{figure.label[locale]}</dt>
                <dd className={`${serif} text-2xl`} style={{ color: J.ink }}>
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div className="site-container mt-10 grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
        <div className="min-w-0 space-y-6">
          {profile ? (
            <Block id="member-about" title={UI.bio[locale]}>
              <div className="space-y-4 text-[15px] leading-relaxed text-[#2F2F2F]">
                {profile.about.map((paragraph, i) => (
                  <p key={i}>{paragraph[locale]}</p>
                ))}
              </div>
            </Block>
          ) : null}
          {profile?.career ? (
            <Block id="member-career" title={UI.career[locale]}>
              <Timeline steps={profile.career} locale={locale} />
            </Block>
          ) : null}
          {profile?.education ? (
            <Block id="member-education" title={UI.education[locale]}>
              <Timeline steps={profile.education} locale={locale} />
            </Block>
          ) : null}
          {papers.length ? (
            <Block id="member-papers" title={`${UI.papersHere[locale]} · ${issue.label[locale]}`}>
              <ol className="border-b" style={{ borderColor: J.line }}>
                {papers.map((article) => (
                  <ArticleRow key={article.slug} article={article} issue={issue} locale={locale} />
                ))}
              </ol>
            </Block>
          ) : null}
          {profile?.publications ? (
            <Block id="member-publications" title={UI.publications[locale]}>
              <Publications items={profile.publications} />
            </Block>
          ) : null}
        </div>

        <aside>
          {profile?.interests ? (
            <AsideBox title={UI.interests[locale]}>
              <ul className="flex flex-wrap gap-1.5">
                {profile.interests.map((item) => (
                  <li key={item.en} className="rounded border px-2.5 py-1 text-[12.5px] text-[#2F2F2F]" style={{ borderColor: J.goldBorder, background: J.goldSoft }}>
                    {item[locale]}
                  </li>
                ))}
              </ul>
            </AsideBox>
          ) : null}
          {profile?.memberships ? (
            <AsideBox title={UI.memberships[locale]}>
              <BulletList items={profile.memberships} locale={locale} />
            </AsideBox>
          ) : null}
          {profile?.awards ? (
            <AsideBox title={UI.awards[locale]}>
              <ul className="space-y-3 text-[13.5px] leading-relaxed text-[#2F2F2F]">
                {profile.awards.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <Award className="mt-0.5 h-4 w-4 shrink-0" style={{ color: J.gold }} aria-hidden />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </AsideBox>
          ) : null}
          {profile ? (
            <AsideBox title={UI.sources[locale]}>
              <ul className="space-y-1.5 text-[13px]">
                {profile.sources.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1 font-semibold hover:underline"
                      style={{ color: J.goldText }}
                    >
                      {hostOf(url)} <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12px] leading-relaxed text-[#6B6B6B]">{(profile.fromMember ? UI.memberNote : UI.sourcesNote)[locale]}</p>
            </AsideBox>
          ) : null}
        </aside>
      </div>

      <nav className="site-container mt-8" aria-label={UI.board[locale]}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <SectionLabel>{UI.board[locale]}</SectionLabel>
          <Link
            to={`${journalPath(locale)}#jdop-board`}
            className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-bold hover:underline"
            style={{ color: J.goldText }}
          >
            <Users className="h-4 w-4" aria-hidden /> {UI.allMembers[locale]}
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {prev ? <NeighbourLink member={prev} locale={locale} side="prev" /> : null}
          {next ? <NeighbourLink member={next} locale={locale} side="next" /> : null}
        </div>
      </nav>
    </div>
  );
}
