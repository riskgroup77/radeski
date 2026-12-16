import { useEffect, useRef } from 'react';
import { CalendarCheck, ChevronRight, Send, X } from 'lucide-react';
import type { Locale } from '../types';
import {
  APPOINTMENT_BOOKING_URL,
  APPOINTMENT_LINK_REL,
  APPOINTMENT_LINK_TARGET,
  BOOKING_CHOOSER_EVENT,
  CLINIC_BOT_HANDLE,
  CLINIC_BOT_URL,
} from '../config/links';
import { incrementClientCount } from '../utils/clientCount';

const TEXT: Record<Locale, { title: string; lead: string; online: string; onlineHint: string; bot: string; botHint: string; close: string }> = {
  uz: {
    title: 'Qabulga yozilish',
    lead: "O'zingizga qulay usulni tanlang",
    online: 'Onlayn yozilish',
    onlineHint: 'Yozilish sahifasi brauzerda ochiladi',
    bot: 'Telegram bot orqali',
    botHint: 'Telegram ochilgach, START tugmasini bosing',
    close: 'Yopish',
  },
  ru: {
    title: 'Запись на приём',
    lead: 'Выберите удобный способ',
    online: 'Онлайн-запись',
    onlineHint: 'Страница записи откроется в браузере',
    bot: 'Через Telegram-бот',
    botHint: 'Когда откроется Telegram, нажмите START',
    close: 'Закрыть',
  },
  en: {
    title: 'Book an appointment',
    lead: 'Choose what suits you',
    online: 'Online booking',
    onlineHint: 'The booking page opens in your browser',
    bot: 'Telegram bot',
    botHint: 'When Telegram opens, press START',
    close: 'Close',
  },
};

/** Booking window: the online booking page or the clinic's Telegram bot. Opened by openAppointmentBooking(). */
export default function BookingChooser({ locale }: { locale: Locale }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const t = TEXT[locale];

  useEffect(() => {
    const onOpen = (event: Event) => {
      const dialog = dialogRef.current;
      // Old browsers without <dialog>: the caller opens the booking page itself.
      if (typeof dialog?.showModal !== 'function') return;
      event.preventDefault();
      if (!dialog.open) dialog.showModal();
    };
    window.addEventListener(BOOKING_CHOOSER_EVENT, onOpen);
    return () => window.removeEventListener(BOOKING_CHOOSER_EVENT, onOpen);
  }, []);

  const choose = () => {
    incrementClientCount();
    dialogRef.current?.close();
  };

  const options = [
    { href: APPOINTMENT_BOOKING_URL, icon: CalendarCheck, label: t.online, hint: t.onlineHint, iconClass: 'bg-brand-gold' },
    { href: CLINIC_BOT_URL, icon: Send, label: t.bot, hint: `${CLINIC_BOT_HANDLE} · ${t.botHint}`, iconClass: 'bg-[#1F7FB5]' },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-chooser-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-left shadow-2xl backdrop:bg-[#071B2E]/60"
    >
      <div className="p-5 sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-chooser-title" className="font-display text-xl font-bold text-brand-text-primary">
              {t.title}
            </h2>
            <p className="mt-1 text-sm text-brand-text-secondary">{t.lead}</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.close}
            className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-text-secondary hover:bg-brand-offwhite"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="space-y-3">
          {options.map(({ href, icon: Icon, label, hint, iconClass }) => (
            <a
              key={href}
              href={href}
              target={APPOINTMENT_LINK_TARGET}
              rel={APPOINTMENT_LINK_REL}
              onClick={choose}
              className="group flex items-center gap-4 rounded-xl border border-brand-sectiongray p-4 no-underline transition-colors hover:border-brand-gold hover:bg-brand-offwhite"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white ${iconClass}`}>
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold text-brand-text-primary">{label}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-brand-text-secondary">{hint}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-brand-gold transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </dialog>
  );
}
