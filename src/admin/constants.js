export const EVENT_TYPES = [
  'Baby Shower',
  'Birthday',
  'Wedding',
  'Graduation',
  'South Asian Event',
  'Anniversary',
  'Bridal Shower',
  'Other',
];

export const EVENT_STATUSES = [
  'inquiry',
  'booked',
  'in-progress',
  'completed',
  'cancelled',
];

export const TRANSACTION_CATEGORIES = [
  'Balloons & supplies',
  'Florals',
  'Rental / equipment',
  'Travel',
  'Labor',
  'Marketing',
  'Other',
];

export const EMPTY_EVENT = {
  clientName: '',
  eventName: '',
  eventType: EVENT_TYPES[0],
  date: '',
  location: '',
  totalPrice: '',
  depositPaid: '',
  balanceRemaining: '',
  status: 'inquiry',
  notes: '',
};

export const BOOKING_STATUSES = ['new', 'contacted', 'scheduled', 'converted', 'closed'];

export const EMPTY_TRANSACTION = {
  merchantName: '',
  amount: '',
  date: '',
  category: TRANSACTION_CATEGORIES[0],
  note: '',
  linkedEventId: '',
};
