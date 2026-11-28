/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  LISTINGS — edit this file to add / update / remove subleases.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  The four listings below are SAMPLE data copied from the Figma prototype.
 *  Replace them with your real, verified listings.
 *
 *  Tips
 *  • `id` must be unique and URL-friendly (it becomes /#/listing/<id>).
 *  • Dates are YYYY-MM-DD.
 *  • `monthlyPrice` is a number in dollars (what renters pay per month, all-in).
 *  • Photos: put image files in /public/listings/ and reference them as
 *    '/listings/your-photo.jpg', or paste a full https:// image URL.
 *  • `lat` / `lng` should be APPROXIMATE (neighborhood-level), not the exact
 *    address. Exact addresses are only shared after you connect both parties.
 *  • Tags used by the filters must match the option names in FILTER_GROUPS
 *    (bottom of this file) exactly.
 *  • Set `hidden: true` to take a listing down without deleting it.
 */

export type RoomType = 'Private room' | 'Shared room' | 'Entire place'
export type Roommates = 'Women only' | 'Men only' | 'Gender inclusive'

export type Listing = {
  id: string
  title: string
  neighborhood: string
  distanceToCampus: string
  lat: number
  lng: number
  availableFrom: string
  availableTo: string
  monthlyPrice: number
  /** e.g. 'all-in' or 'plus ~$60 utilities' — shown next to the price on the detail page */
  priceNote?: string
  roomType: RoomType
  roommates: Roommates
  amenities: string[]
  household: string[]
  /** Checks your team has done on this listing, shown to renters */
  verification: string[]
  photos: string[]
  description: string
  host: {
    firstName: string
    lastInitial: string
    role: string
  }
  reviews?: { text: string; author: string }[]
  hidden?: boolean
}

export const listings: Listing[] = [
  {
    id: 'grove-st-single-rooms',
    title: '3 single rooms in 2-story house',
    neighborhood: 'Banana Hill · Grove St',
    distanceToCampus: '25-min walk · 10-min bike to campus',
    // Exact building location (619 Grove St, via OpenStreetMap)
    lat: 35.2905454,
    lng: -120.6564519,
    availableFrom: '2027-01-01',
    availableTo: '2027-05-31',
    monthlyPrice: 1600,
    priceNote: 'per person, utilities included',
    roomType: 'Private room',
    roommates: 'Gender inclusive',
    amenities: ['Utilities included', 'Washer/dryer'],
    household: ['Students preferred'],
    verification: ['Cal Poly student verified'],
    photos: [
      '/listings/grove-exterior.jpg',
      '/listings/grove-bedroom.jpg',
      '/listings/grove-kitchen.jpg',
      '/listings/grove-bathroom.jpg',
      '/listings/grove-laundry.jpg',
    ],
    description:
      'Three single rooms available in a newer two-story house on Grove St. Bright rooms with wood-style floors, a modern kitchen with stainless appliances, and in-unit washer/dryer. $1,600 per person per month with utilities included.\n\nAvailable January 1 through May 31, 2027, with an option to stay longer. Open to Cal Poly students of all genders. About a 25-minute walk or 10-minute bike ride to campus.',
    host: { firstName: 'Garrett', lastInitial: 'G', role: 'Business Administration student' },
  },
]

export const visibleListings = listings.filter(l => !l.hidden)

export const getListing = (id: string) => visibleListings.find(l => l.id === id)

/** Filter dropdowns on the Find a place page. */
export const FILTER_GROUPS = [
  { key: 'roomType', label: 'Room type', options: ['Private room', 'Shared room', 'Entire place'] },
  { key: 'amenities', label: 'Amenities', options: ['Furnished', 'Utilities included', 'Private bath', 'Parking', 'Washer/dryer', 'Pets OK'] },
  { key: 'verification', label: 'Verification', options: ['Landlord approved', 'Lease verified'] },
  { key: 'roommates', label: 'Roommates', options: ['Women only', 'Men only', 'Gender inclusive'] },
  { key: 'household', label: 'Household', options: ['Quiet home', 'Social home', 'Non-smoking', 'LGBTQ+ friendly', 'Students preferred'] },
] as const

export type FilterKey = (typeof FILTER_GROUPS)[number]['key']

/** Cal Poly campus, used to center the map. */
export const CAMPUS = { lat: 35.3005, lng: -120.6625 }
