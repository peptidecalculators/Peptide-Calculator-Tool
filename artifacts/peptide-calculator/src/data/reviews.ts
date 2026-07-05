export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    name: "Michael Turner",
    location: "Austin, TX",
    rating: 5,
    text: "This calculator saved me so much time. I used to redo my reconstitution math three times just to be sure — now I just plug in the numbers and get an instant, accurate answer.",
  },
  {
    name: "Sarah Collins",
    location: "Denver, CO",
    rating: 5,
    text: "Super clean interface and the syringe visual is a great touch. Makes it so much easier to double-check my draw before I do anything.",
  },
  {
    name: "James Whitfield",
    location: "Columbus, OH",
    rating: 5,
    text: "I bookmarked this site the first time I used it. The blog articles are genuinely useful too, not just fluff — they actually explain the 'why' behind the math.",
  },
  {
    name: "Emily Roberts",
    location: "Seattle, WA",
    rating: 5,
    text: "Exactly what I needed for my lab work. Fast, free, and doesn't require creating an account. Highly recommend to anyone doing peptide research.",
  },
  {
    name: "David Nguyen",
    location: "San Diego, CA",
    rating: 5,
    text: "The custom dose and strength fields are a lifesaver for odd vial sizes. Best free peptide calculator I've found online.",
  },
  {
    name: "Rachel Kim",
    location: "Chicago, IL",
    rating: 5,
    text: "I appreciate how transparent the formulas are. It's clear this was built by people who actually understand reconstitution math, not just a generic converter.",
  },
  {
    name: "Brian Foster",
    location: "Charlotte, NC",
    rating: 5,
    text: "Simple, fast, and accurate. I use it every time I reconstitute a new vial. The product reference pages are a nice bonus too.",
  },
  {
    name: "Laura Bennett",
    location: "Phoenix, AZ",
    rating: 5,
    text: "This is now part of my standard research routine. The syringe unit conversion alone has saved me from a couple of costly mistakes.",
  },
  {
    name: "Kevin Alvarez",
    location: "Miami, FL",
    rating: 5,
    text: "Clean design, no clutter, no ads getting in the way. Just an accurate calculator that does exactly what it says.",
  },
  {
    name: "Nicole Parker",
    location: "Boston, MA",
    rating: 5,
    text: "I recommend this to everyone in my research group. It's become our go-to reference for reconstitution and dosing calculations.",
  },
  {
    name: "Andrew Mitchell",
    location: "Portland, OR",
    rating: 5,
    text: "Straightforward and reliable. I've compared it against my manual calculations multiple times and it's always spot on.",
  },
];
