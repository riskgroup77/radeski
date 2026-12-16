import type { AnchorHTMLAttributes, ReactNode } from 'react';
import {
  APPOINTMENT_BOOKING_URL,
  APPOINTMENT_LINK_REL,
  APPOINTMENT_LINK_TARGET,
  openAppointmentBooking,
} from '../config/links';

type AppointmentBookingLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'target' | 'rel'
> & {
  children: ReactNode;
};

/** Booking button: opens the chooser; the href serves visitors without JavaScript and "open in a new tab". */
export default function AppointmentBookingLink({
  children,
  className,
  onClick,
  ...props
}: AppointmentBookingLinkProps) {
  return (
    <a
      href={APPOINTMENT_BOOKING_URL}
      target={APPOINTMENT_LINK_TARGET}
      rel={APPOINTMENT_LINK_REL}
      data-booking-trigger
      aria-haspopup="dialog"
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        openAppointmentBooking();
      }}
      {...props}
    >
      {children}
    </a>
  );
}
