import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import NavDropdownPanel from './NavDropdownPanel';
import NavSideFlyout from './NavSideFlyout';
import {
  NAV_SIDE_FLYOUT_SELECTOR,
  useNavDropdownHoverZone,
  useNavSideFlyoutController,
} from '../utils/navDropdownHover';
import type { NavMediaGroup, NavMediaItem } from '../utils/mediaNavGroups';

/**
 * Header menus for Videos, Results and Branches, built like the Prices menu: hovering the
 * menu lists its groups, hovering a group lists its items in a side panel; a group or an item
 * opens the page on it. The open state lives in the Header, so opening this menu closes the
 * others and the other menus close this one.
 */

const navDropdownShellClass =
  'w-max min-w-[260px] max-w-[min(340px,calc(100vw-1.5rem))] overflow-visible bg-white border border-slate-150 rounded-xl shadow-2xl py-2';
const navDropdownScrollClass =
  'max-h-[min(calc(100dvh-var(--app-header-live-h)-7rem),520px)] overflow-y-auto overscroll-contain';

/** The current page and hash this link points at (for the gold "you are here" colour). */
function isCurrentHref(href: string | undefined, pathname: string, hash: string): boolean {
  if (!href || /^(https?:|tel:|mailto:)/.test(href)) return false;
  const [path, fragment = ''] = href.split('#');
  if (path !== pathname) return false;
  return fragment ? decodeURIComponent(hash.replace(/^#/, '')) === decodeURIComponent(fragment) : false;
}

function groupClass(active: boolean) {
  return `block px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-brand-offwhite ${
    active ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10' : 'text-brand-text-secondary hover:text-brand-text-primary'
  }`;
}

function itemClass(active: boolean) {
  return `block px-4 py-2 text-[12px] font-medium leading-snug break-words transition-colors hover:bg-brand-offwhite ${
    active ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10' : 'text-brand-text-secondary hover:text-brand-text-primary'
  }`;
}

function ItemContent({ item }: { item: NavMediaItem }) {
  return (
    <>
      <span className="block">{item.label}</span>
      {item.note && (
        <span className="block mt-0.5 text-[11px] font-semibold text-brand-gold-dark break-words">{item.note}</span>
      )}
    </>
  );
}

/** A link inside the site, a map / phone / website link, or a line of information. */
function NavMediaItemLink({
  item,
  className,
  onNavigate,
  role,
}: {
  item: NavMediaItem;
  className: string;
  onNavigate: () => void;
  role?: string;
}) {
  if (!item.href) {
    return (
      <div className={className.replace('hover:bg-brand-offwhite', '')}>
        <ItemContent item={item} />
      </div>
    );
  }
  if (item.external) {
    const web = /^https?:/.test(item.href);
    return (
      <a
        href={item.href}
        role={role}
        onClick={onNavigate}
        className={className}
        {...(web ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <ItemContent item={item} />
      </a>
    );
  }
  return (
    <Link to={item.href} role={role} onClick={onNavigate} className={className}>
      <ItemContent item={item} />
    </Link>
  );
}

function GroupRow({
  group,
  isFlyoutOpen,
  active,
  onRowEnter,
  onRowLeave,
  onNavigate,
  pathname,
  hash,
}: {
  group: NavMediaGroup;
  isFlyoutOpen: boolean;
  active: boolean;
  onRowEnter: () => void;
  onRowLeave: (event: React.MouseEvent) => void;
  onNavigate: () => void;
  pathname: string;
  hash: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  if (group.items.length === 0) {
    return (
      <Link to={group.href} role="menuitem" onClick={onNavigate} className={groupClass(active)}>
        {group.label}
      </Link>
    );
  }

  return (
    <div ref={rowRef} className="relative overflow-visible" onMouseEnter={onRowEnter} onMouseLeave={onRowLeave}>
      <Link
        to={group.href}
        role="menuitem"
        onClick={onNavigate}
        className={`${groupClass(active)} flex items-center justify-between gap-2`}
      >
        <span className="min-w-0 break-words">{group.label}</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-brand-gold/80" />
      </Link>
      <NavSideFlyout
        isOpen={isFlyoutOpen}
        anchorRef={rowRef}
        title={group.label}
        onMouseEnter={onRowEnter}
        onMouseLeave={onRowLeave}
      >
        {group.items.map((item) => (
          <NavMediaItemLink
            key={item.id}
            item={item}
            role="menuitem"
            onNavigate={onNavigate}
            className={itemClass(isCurrentHref(item.href, pathname, hash))}
          />
        ))}
      </NavSideFlyout>
    </div>
  );
}

export interface NavMediaMenuProps {
  groups: NavMediaGroup[];
  /** The menu's button text (with the chevron). */
  trigger: ReactNode;
  triggerClass: string;
  onTriggerClick: () => void;
  title: string;
  extraTitle?: string;
  allLabel: string;
  allHref: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function NavMediaMenu({
  groups,
  trigger,
  triggerClass,
  onTriggerClick,
  title,
  extraTitle,
  allLabel,
  allHref,
  isOpen,
  onOpen,
  onClose,
}: NavMediaMenuProps) {
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const [activeFlyout, setActiveFlyout] = useState<string | null>(null);
  const flyout = useNavSideFlyoutController(menuRef, setActiveFlyout, 300);

  const close = () => {
    flyout.cancelClose();
    setActiveFlyout(null);
    onClose();
  };
  const closeRef = useRef(close);
  closeRef.current = close;

  const hover = useNavDropdownHoverZone(onOpen, close, menuRef, isOpen, 560);

  // Close after following a link and when another page opens.
  useEffect(() => {
    closeRef.current();
  }, [location.pathname, location.key]);

  useEffect(() => {
    if (!isOpen) setActiveFlyout(null);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menuRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(NAV_SIDE_FLYOUT_SELECTOR)) return;
      closeRef.current();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  const groupActive = (group: NavMediaGroup) =>
    isCurrentHref(group.href, location.pathname, location.hash) ||
    group.items.some((item) => isCurrentHref(item.href, location.pathname, location.hash));

  return (
    <div
      ref={menuRef}
      className="relative shrink-0"
      onMouseEnter={hover.keepOpen}
      onMouseLeave={(event) => hover.scheduleClose(event)}
    >
      <button
        type="button"
        onClick={onTriggerClick}
        className={triggerClass}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {trigger}
      </button>

      {isOpen && (
        <NavDropdownPanel className="-mt-1 pt-1">
          <div className={navDropdownShellClass} role="menu">
            <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-b border-brand-sectiongray/60 mb-1 bg-white">
              {title}
            </p>
            <div className={navDropdownScrollClass}>
              {groups.map((group, index) => (
                <Fragment key={group.id}>
                  {extraTitle && group.kind === 'extra' && groups[index - 1]?.kind === 'direction' && (
                    <p className="px-4 pt-3 pb-1.5 mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-gold border-t border-brand-sectiongray/60">
                      {extraTitle}
                    </p>
                  )}
                  <GroupRow
                    group={group}
                    isFlyoutOpen={activeFlyout === group.id}
                    active={groupActive(group)}
                    onRowEnter={() => {
                      hover.keepOpen();
                      flyout.enter(group.id);
                    }}
                    onRowLeave={(event) => flyout.leave(group.id, event)}
                    onNavigate={close}
                    pathname={location.pathname}
                    hash={location.hash}
                  />
                </Fragment>
              ))}
            </div>
            <div className="border-t border-brand-sectiongray/60 mt-1 pt-1 bg-white">
              <Link
                to={allHref}
                onClick={close}
                className="block px-4 py-2.5 text-[12px] font-semibold text-brand-gold hover:bg-brand-gold-light/10"
              >
                {allLabel}
              </Link>
            </div>
          </div>
        </NavDropdownPanel>
      )}
    </div>
  );
}

export interface MobileNavMediaMenuProps {
  groups: NavMediaGroup[];
  label: string;
  href: string;
  /** Classes of the menu's own row (active / inactive). */
  rowClass: string;
  title: string;
  extraTitle?: string;
  allLabel: string;
  /** "All of this area" link above a group's items. */
  groupAllLabel: string;
  /** Close the mobile menu after a link. */
  onNavigate: () => void;
}

/** The same menu inside the mobile menu: the groups expand in place. */
export function MobileNavMediaMenu({
  groups,
  label,
  href,
  rowClass,
  title,
  extraTitle,
  allLabel,
  groupAllLabel,
  onNavigate,
}: MobileNavMediaMenuProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const navigate = () => {
    setOpenGroup(null);
    setIsOpen(false);
    onNavigate();
  };

  const linkClass = (active: boolean) =>
    `px-3 py-2.5 min-h-[44px] rounded-lg text-sm leading-snug break-words transition-colors touch-manipulation ${
      active
        ? 'text-brand-gold-dark font-semibold bg-brand-gold-light/10'
        : 'text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-offwhite'
    }`;

  return (
    <div className="rounded-lg overflow-hidden">
      <div className="flex items-stretch min-h-[48px]">
        <Link to={href} onClick={navigate} className={`flex-1 min-w-0 text-left px-4 py-3 text-base touch-manipulation ${rowClass}`}>
          {label}
        </Link>
        <button
          type="button"
          onClick={() => {
            setIsOpen((open) => !open);
            setOpenGroup(null);
          }}
          className={`mr-1 shrink-0 px-3 py-3 min-w-[48px] min-h-[48px] inline-flex items-center justify-center touch-manipulation ${rowClass}`}
          aria-expanded={isOpen}
          aria-label={title}
        >
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="mt-1 ml-2 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
          <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">{title}</p>
          {groups.map((group, index) => {
            const expanded = openGroup === group.id;
            return (
              <Fragment key={group.id}>
                {extraTitle && group.kind === 'extra' && groups[index - 1]?.kind === 'direction' && (
                  <p className="px-3 pt-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                    {extraTitle}
                  </p>
                )}
                {group.items.length === 0 ? (
                  <Link to={group.href} onClick={navigate} className={linkClass(false)}>
                    {group.label}
                  </Link>
                ) : (
                  <div className="rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenGroup((current) => (current === group.id ? null : group.id))}
                      className={`w-full flex items-center justify-between gap-2 text-left ${linkClass(false)}`}
                      aria-expanded={expanded}
                    >
                      <span className="min-w-0 break-words">{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="ml-3 pl-3 border-l-2 border-brand-gold/20 flex flex-col gap-0.5 pb-1">
                        <Link to={group.href} onClick={navigate} className={`font-semibold ${linkClass(false)}`}>
                          {groupAllLabel}
                        </Link>
                        {group.items.map((item) => (
                          <NavMediaItemLink
                            key={item.id}
                            item={item}
                            onNavigate={navigate}
                            className={linkClass(isCurrentHref(item.href, location.pathname, location.hash))}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Fragment>
            );
          })}
          <Link
            to={href}
            onClick={navigate}
            className="px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold text-brand-gold hover:bg-brand-gold-light/10 touch-manipulation"
          >
            {allLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
