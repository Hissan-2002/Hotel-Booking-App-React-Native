import { format } from 'date-fns';

export const formatPrice = (value: number): string => {
  const formatted = new Intl.NumberFormat('en-PK').format(value);
  return `₨ ${formatted}`;
};

export const formatPricePerNight = (value: number): string => `${formatPrice(value)}/Night`;

export const formatDateDisplay = (date: Date): string => format(date, 'dd MMM yyyy');
