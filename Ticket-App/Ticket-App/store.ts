import { create } from "zustand";
import { AppState, Movie, MovieState, TicketType } from "./interface";
import {
  SEAT_PRICE,
  SHOWTIMES,
  fromISODate,
  isPast,
  toISODate,
  todayISO,
} from "./utils";

export const movies: Movie[] = [
  {
    id: "1",
    title: "AVATAR:",
    subtitle: "Fire and Ash",
    description:
      "Jake Sully and Neytiri's family grapples with grief after Jake and Neteyam's death, encountering a new, aggressive Na'vi tribe, the Ash People, who are led by the fiery Varang, as the conflict on Pandora escalates and a new moral focus emerges.",
    image: require("./assets/images/Avatar.jpg"),
    poster: require("./assets/images/AvatarPoster.jpg"),
    genres: ["Action", "Fantasy", "Science Fiction", "Adventure"],
    duration: "3h 17m",
    releaseDate: "2025-12-19",
    status: "showing",
  },
  {
    id: "2",
    title: "IS THIS THING ON?",
    description:
      "Kevin Hart returns to the stage with his signature high-energy comedy, delivering hilarious observations about family life, aging, and the absurdities of modern society, while reflecting on his evolution as a comedian and the lessons learned from navigating fame, fatherhood, and the relentless pace of his career.",
    image: require("./assets/images/IsThisThingOn.png"),
    poster: require("./assets/images/IsThisThingOn.png"),
    genres: ["Comedy", "Drama"],
    duration: "2h 01m",
    releaseDate: "2025-12-19",
    status: "showing",
  },
  {
    id: "4",
    title: "THE HOUSEMAID",
    description:
      "Trying to escape her past, Millie takes a job as a live-in maid for the wealthy Winchesters. What starts as a dream job turns dangerous as she uncovers the family's secrets, and learns that nothing in their perfect home is what it seems.",
    image: require("./assets/images/Housemaid.jpg"),
    poster: require("./assets/images/Housemaid.jpg"),
    genres: ["Thriller", "Drama", "Mystery"],
    duration: "2h 11m",
    releaseDate: "2025-12-19",
    status: "showing",
  },
  {
    id: "3",
    title: "THE BATMAN:",
    subtitle: "Vengeance Rises",
    description:
      "In his second year of fighting crime, Batman uncovers corruption in Gotham City while pursuing the Riddler, a sadistic serial killer targeting Gotham's elite, forcing the Dark Knight to confront his own family's dark secrets and redefine what justice means in a city drowning in decay.",
    image: require("./assets/images/Batman.jpg"),
    poster: require("./assets/images/Batman.jpg"),
    genres: ["Action", "Crime", "Drama", "Thriller"],
    duration: "2h 56m",
    releaseDate: "2027-10-01",
    status: "upcoming",
  },
];

export const getMovie = (id: string) => movies.find((m) => m.id === id);

export const movieTitle = (movie: Movie) =>
  [movie.title, movie.subtitle].filter(Boolean).join(" ");

export const useMovieStore = create<MovieState>((set, get) => ({
  movies,
  currentIndex: 0,
  featuredMovie: movies[0],
  nextMovie: () => {
    const nextIndex = (get().currentIndex + 1) % movies.length;
    set({ currentIndex: nextIndex, featuredMovie: movies[nextIndex] });
  },
  setFeaturedMovie: (id) => {
    const index = movies.findIndex((m) => m.id === id);
    if (index === -1) return;
    set({ currentIndex: index, featuredMovie: movies[index] });
  },
}));

export const useAppStore = create<AppState>((set, get) => ({
  booking: null,
  tickets: [],
  user: null,
  favorites: [],

  toggleFavorite: (movieId) => {
    const favorites = get().favorites;
    set({
      favorites: favorites.includes(movieId)
        ? favorites.filter((id) => id !== movieId)
        : [...favorites, movieId],
    });
  },

  startBooking: (movieId, date) => {
    // Use the first showtime that hasn't started; if the day is over, tomorrow.
    let day = date ?? todayISO();
    let time = SHOWTIMES.find((t) => !isPast(day, t));
    if (!time) {
      const next = fromISODate(day);
      next.setDate(next.getDate() + 1);
      day = toISODate(next);
      time = SHOWTIMES[0];
    }
    set({ booking: { movieId, date: day, time, seats: [] } });
  },

  setShowtime: (date, time) => {
    const booking = get().booking;
    if (!booking) return;
    // Seats belong to one showing, so changing it starts the choice again.
    set({ booking: { ...booking, date, time, seats: [] } });
  },

  toggleSeat: (seat) => {
    const booking = get().booking;
    if (!booking || !seat.isAvailable) return;
    const taken = booking.seats.some((s) => s.id === seat.id);
    set({
      booking: {
        ...booking,
        seats: taken
          ? booking.seats.filter((s) => s.id !== seat.id)
          : [...booking.seats, seat],
      },
    });
  },

  clearSeats: () => {
    const booking = get().booking;
    if (booking) set({ booking: { ...booking, seats: [] } });
  },

  confirmPayment: (method) => {
    const booking = get().booking;
    const movie = booking && getMovie(booking.movieId);
    if (!booking || !movie || booking.seats.length === 0) return null;

    const ticket: TicketType = {
      id: `${Date.now()}`,
      movieId: movie.id,
      movieTitle: movieTitle(movie),
      date: booking.date,
      time: booking.time,
      seats: booking.seats.map((s) => s.number),
      total: booking.seats.length * SEAT_PRICE,
      paymentMethod: method,
      createdAt: new Date().toISOString(),
    };
    set({ tickets: [ticket, ...get().tickets], booking: null });
    return ticket;
  },

  deleteTicket: (id) =>
    set({ tickets: get().tickets.filter((t) => t.id !== id) }),

  login: (user) => set({ user }),
  logout: () => set({ user: null, booking: null }),
}));
