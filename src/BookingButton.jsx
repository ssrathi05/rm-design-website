import { useBooking } from './BookingContext.jsx';

export function BookingButton({ children, className = '', ...props }) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      className={className}
      onClick={openBooking}
      {...props}
    >
      {children}
    </button>
  );
}
