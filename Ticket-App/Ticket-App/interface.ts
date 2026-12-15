import { ReactNode } from "react";
import { ColorValue } from "react-native";

export type EmptyStateProps = {
  text: string;
};
export type PaymentMethodId = "mastercard" | "visa" | "mtn" | "airtel";

export type TicketType = {
  id: string;
  movieId: string;
  movieTitle: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm
  seats: string[];
  total: number;
  paymentMethod: PaymentMethodId;
  createdAt: string;
};
export type TicketProps = {
  ticket: TicketType;
  onDelete?: () => void;
};

export type Movie = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: any; // full-screen background on Home
  poster: any; // portrait card on Explore
  genres: string[];
  duration: string;
  releaseDate: string; // yyyy-mm-dd
  status: "showing" | "upcoming";
};

export type MovieState = {
  movies: Movie[];
  featuredMovie: Movie;
  currentIndex: number;
  nextMovie: () => void;
  setFeaturedMovie: (id: string) => void;
};

export type Booking = {
  movieId: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm
  seats: seatType[];
};

export type User = {
  name: string;
  email: string;
};

export type AppState = {
  booking: Booking | null;
  tickets: TicketType[];
  user: User | null;
  favorites: string[];
  toggleFavorite: (movieId: string) => void;
  startBooking: (movieId: string, date?: string) => void;
  setShowtime: (date: string, time: string) => void;
  toggleSeat: (seat: seatType) => void;
  clearSeats: () => void;
  confirmPayment: (method: PaymentMethodId) => TicketType | null;
  deleteTicket: (id: string) => void;
  login: (user: User) => void;
  logout: () => void;
};

export type datesType = {
  day: string;
  date: string;
  selected?: boolean;
  onPress?: () => void;
  className?: string;
};
export type dashboardMoviesType = {
  movie: Movie;
  onPress?: () => void;
};

export type sofaType = {
  text?: string;
  color: string;
  className?: string;
  onSeatPress?: (id: string, number: string, isAvailable: boolean) => void;
};

export type seatType = {
  id: string;
  number: string;
  isAvailable: boolean;
};

export type SeatProps = {
  seats: seatType[];
  onSeatPress: (seat: seatType) => void;
  selectedSeats: seatType[];
};

export type ButtonProps = {
  name: string;
  amount?: number | string;
  onPress?: () => void;
  className?: string;
  disabled?: boolean;
};
export type backButtonType = {
  onPress: () => void;
};
export type featherType = { onPress?: () => void };

export type masterCardType = {
  cx?: string;
  size?: number;
};

export type CardDetails = {
  number: string;
  expiry: string;
  cvc: string;
};

export type CardProp = {
  cardName: string;
  holderName: string;
  cardLogo: ReactNode;
  colors: [ColorValue, ColorValue, ...ColorValue[]];
  value: CardDetails;
  onChange: (value: CardDetails) => void;
};

export type MobileMoneyProp = {
  providerName: string;
  colors: [ColorValue, ColorValue, ...ColorValue[]];
  phone: string;
  onChange: (phone: string) => void;
};

export type paymentMethodsCardProp = {
  selected: PaymentMethodId | null;
  onSelect: (id: PaymentMethodId) => void;
};
