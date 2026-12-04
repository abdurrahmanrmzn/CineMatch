# CineMatch
## Live Demo

[Explore CineMatch](https://cinematch-abdul-r2.vercel.app)
**A React-based movie discovery and cinema booking demo.**

CineMatch is a front-end web application that combines movie discovery with a simple cinema-style booking experience. Users can explore currently playing movies, view movie details, select showtimes, choose seats, and manage their bookings through a clean, responsive interface.

The project was developed as a practical exercise in React development, API integration, component-based architecture, client-side routing, and browser data persistence.

## Application Preview

### Home Page

![CineMatch Home Page](public/screenshots/home.jpg)

## Features

### Movie Discovery
- Browse currently playing movies using the TMDB API.
- Display movie posters, ratings, and genre information.
- Present a curated selection of up to eight movies.
- Navigate between movie listings and individual movie pages.

### Movies

![Movie Details Page](public/screenshots/movie.jpg)

### Movie Details
- View information about a selected movie.
- Read the movie overview and explore its details.
- Navigate from a movie's information page to the booking experience.

### Movies Details

![Movie Details Page](public/screenshots/movieDetails.jpg)

### Cinema Booking
- Select an available showtime.
- Choose seats using an interactive seat-selection interface.
- View selected seats and automatically calculated booking totals.
- Prevent selection of seats already occupied by existing local bookings.
- Generate a booking confirmation with a unique reference.

### Booking Experience

Select a showtime, choose seats, and review the booking details.

![Booking and seat selection](public/screenshots/booking.jpg)

### Booking Confirmation

![Booking confirmation](public/screenshots/confirmBooking.jpg)

### Booking Management
- View previously created bookings.
- Review movie, showtime, seat, and price information.
- Remove bookings from booking history.
- Retain booking records using browser local storage.

### My Bookings

![My Bookings Page](public/screenshots/bookingDetails.jpg)

### User Experience
- Responsive layouts for desktop, tablet, and mobile.
- Mobile navigation menu.
- Loading and error states with retry functionality.
- Clear navigation between application pages.
- Accessible labels and keyboard-friendly interactions.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| JavaScript | Application logic and functionality |
| React Router DOM 7 | Client-side navigation |
| Vite 8 | Development server and production builds |
| CSS3 | Styling and responsive layouts |
| TMDB API | Movie information and data |
| Browser localStorage | Client-side booking persistence |
| ESLint | Code quality and linting |
| Git & GitHub | Version control |

## Application Pages

| Page | Description |
|---|---|
| Home | Displays currently playing movies and movie discovery content. |
| Movie Details | Presents information about a selected movie. |
| Booking | Provides showtime selection, seat selection, and booking confirmation. |
| My Bookings | Displays and manages previously created bookings. |

## How It Works

1. CineMatch retrieves currently playing movies from the TMDB API.
2. Users browse the available movies and select one.
3. The movie details page displays additional information.
4. Users proceed to the booking page and select a showtime.
5. Available seats can be selected through the seat-selection interface.
6. The application calculates the booking total and generates a confirmation.
7. Booking information is saved in browser local storage.
8. Users can revisit their booking history and remove existing bookings.

## Getting Started

Follow these instructions to run CineMatch locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

You will also need a TMDB API Read Access Token.

### 1. Clone the repository

```bash
git clone https://github.com/abdurrahmanrmzn/CineMatch.git
```

### 2. Navigate to the project directory

```bash
cd CineMatch
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory of the project.

Add your TMDB API Read Access Token:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token
```

Replace the placeholder with your own token.

**Important:** Keep your credentials private. Do not commit your `.env` file to GitHub.

Vite exposes variables prefixed with `VITE_` to client-side application code. Therefore, this token is not suitable for protecting a secret that must remain confidential in a production application.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access CineMatch.

### 6. Create a production build

```bash
npm run build
```

The production-ready application will be generated inside the `dist` directory.

### 7. Preview the production build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to check the code. |

## Project Structure

```text
CineMatch/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── hero.webp
│   │
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieCard.css
│   │   ├── SiteHeader.jsx
│   │   └── SiteHeader.css
│   │
│   ├── hooks/
│   │   ├── useNowPlayingMovies.js
│   │   └── useMovieDetails.js
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── MovieDetailsPage.jsx
│   │   ├── BookingPage.jsx
│   │   └── MyBookingsPage.jsx
│   │
│   ├── App.jsx
│   └── App.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

*This is a simplified overview of the main application files. Additional configuration and stylesheet files may also be present.*

## Implementation Highlights

### Component-Based Architecture

The application is organised into reusable components and page-level components. This separates responsibilities and makes the interface easier to maintain and extend.

### Custom React Hooks

Two custom hooks manage movie data retrieval:

- `useNowPlayingMovies` retrieves currently playing movies, maps the API response into the application's movie data structure, and manages loading, error, and retry states.
- `useMovieDetails` retrieves information for an individual movie and manages its loading, error, and retry states.

Both hooks use `fetch` and `AbortController` to handle API requests and clean up requests when necessary.

### TMDB API Integration

CineMatch communicates with The Movie Database API using Bearer token authentication.

The application uses:
- The Now Playing Movies endpoint.
- The Movie Details endpoint.

Movie information is retrieved dynamically rather than being maintained as a static collection.

### Client-Side Data Persistence

Booking records are stored using the browser's `localStorage`. This allows booking information to remain available after refreshing the page in the same browser.

### Seat Availability Logic

The booking interface checks existing local booking records for the selected movie and showtime to identify occupied seats.

## Project Scope and Limitations

CineMatch is a front-end demonstration project, not a production cinema reservation platform.

- Booking records are stored locally in the user's browser.
- No real cinema seats are reserved.
- There is no backend database or central booking service.
- Booking information is not synchronised across different browsers or devices.
- No real payment processing is implemented.
- Local storage does not provide reliable multi-user or concurrent seat reservation.

These limitations define the scope of the current implementation.

## Future Improvements

Potential areas for further development include:

- Backend integration for centralised booking management.
- Database storage for user accounts and booking records.
- User authentication and profiles.
- Real-time seat availability across multiple users.
- Integration with a secure payment gateway.
- Automated testing of important booking workflows.
- Production deployment and environment configuration.

## Learning Outcomes

Developing CineMatch provided practical experience in:

- Building a multi-page React application.
- Creating reusable components.
- Developing custom React hooks.
- Integrating a third-party REST API.
- Managing application state and user interactions.
- Implementing client-side routing.
- Persisting data with browser local storage.
- Handling loading, error, and retry states.
- Building responsive layouts using CSS.
- Managing source code with Git and GitHub.
- Preparing and validating production builds.

## Acknowledgements

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for movie data and API access.
- [React](https://react.dev/) for the UI library.
- [Vite](https://vite.dev/) for development and build tooling.

## Author

**Abdur Rahman Ramzan**

Software Engineering Undergraduate

- GitHub: [abdurrahmanrmzn](https://github.com/abdurrahmanrmzn)
- LinkedIn: [Abdur Rahman Ramzan](https://www.linkedin.com/in/abdurrahman-ramzan)

---

*Developed as a practical project exploring modern front-end development and a cinema-style booking workflow.*
