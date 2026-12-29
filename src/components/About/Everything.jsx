"use client";

import Cards from "@/components/Catalogue/Cards";
import { BOOKCASE, DIARY } from "./addresses";
import Arcade from "./Arcade";
import Books from "./Books";
import Films from "./Films";
import Hello from "./Hello";
import Laptop from "./Laptop";
import Prints from "./Prints";
import Rock from "./Rock";

const photo = (file, alt, focus, sizes) => ({
  slug: `photo-${file}`,
  photo: { src: `/images/about/${file}`, alt, focus, sizes, here: true },
});

// A photo that's two columns wide, wherever there are two.
const ACROSS = "(width >= 1712px) 50vw, (width >= 1032px) 66vw, (width >= 672px) 97vw, 140vw";

/**
 * What's on the About page, in order. It's laid out the way Home is: see src/home.js for what each thing means.
 * Three are wide, and no two of those can share a row, so there's always a narrow one for each.
 */
const all = ({ films, books }) => [
  {
    slug: "laptop",
    title: "I got my first laptop when I was about 10",
    long: true,
    meta: ["Computers"],
    object: [0.6, 1.26],
    Card: Laptop,
  },
  {
    slug: "arcade",
    title: "I spend far too long playing video games",
    long: true,
    meta: ["Games", "You can play this one"],
    object: [0.6, 1],
    Card: Arcade,
  },
  {
    slug: "films",
    title: "Films I’ve watched",
    meta: ["From my Letterboxd"],
    href: DIARY,
    wide: 1,
    object: [1.36, 2.4],
    details: films,
    aside: `The last few I logged were ${films
      .slice(0, 5)
      .map(({ title }) => title)
      .join(", ")}.`,
    Card: Films,
  },
  books
    ? {
        slug: "books",
        title: "Books I’ve read",
        meta: ["From my shelf on Your Next Tale"],
        href: BOOKCASE,
        object: [0.7, 1.34],
        details: books,
        aside: `The last few I finished were ${books
          .slice(0, 5)
          .map(({ title }) => title)
          .join(", ")}.`,
        Card: Books,
      }
    : {
        // Without the shelf there's no saying which books, so this only says what kind.
        slug: "books",
        title: "I love fantasy and sci-fi books",
        long: true,
        meta: ["Books"],
        href: "/case-studies/your-next-tale",
        object: [0.7, 1.34],
        Card: Books,
      },
  photo("image-4.jpg", "Bright red rhododendron flowers", "50% 50%"),
  {
    slug: "prints",
    title: "I also love exploring the world with my wife",
    long: true,
    meta: ["My photos", "Press one to see the next"],
    wide: 3,
    object: [0.84, 1.42],
    Card: Prints,
  },
  {
    ...photo(
      "hero.jpg",
      "A couple kissing on some steps while their guests hold up sparklers",
      "50% 42%",
      ACROSS
    ),
    wide: 2,
  },
  {
    slug: "brighton",
    title: "I’m based in Brighton",
    meta: ["Where I am"],
    object: [0.6, 1.34],
    Card: Rock,
  },
];

/** The About page: a hello, and then what there is to Callum other than work. */
export default function Everything({ films, books }) {
  return <Cards intro={<Hello />} cards={all({ films, books })} />;
}
