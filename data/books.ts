export interface BookProps {
  id: string;
  category: string;
  thumbnail: string;
  title: string;
  rating: number;
  reviews: number;
  available: boolean;
  date_exit?: string | null;
  date_expiration?: string | null;
  user_id: string | null;
}

const BOOKS: BookProps[] = [
  {
    id: "cmn7ty7ft000c04l8eu541kiq",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: true,
    date_exit: null,
    date_expiration: null,
    user_id: null,
  },
  {
    id: "cmn7tzq7e000004l1ebrlbmrv",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-24T01:35:55.450Z",
    date_expiration: "2026-04-07T01:35:55.450Z",
    user_id: "cmn7utn0q000004l5eqk21pna",
  },
  {
    id: "cmn7tzv3m000104l1hdgqbwtr",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-11T01:35:55.450Z",
    date_expiration: "2026-02-27T01:35:55.450Z",
    user_id: "cmn7utn0q000224l5eqk21pna",
  },
  {
    id: "cmn7u062h000204l1a9c56vz7",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: true,
    date_exit: null,
    date_expiration: null,
    user_id: null,
  },
  {
    id: "cmn7u0g6g000304l10h1jhxo7",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-24T01:35:55.450Z",
    date_expiration: "2026-04-07T01:35:55.450Z",
    user_id: "cmn7utn0q000224l5eqk21pna",
  },
  {
    id: "cmn7u0npi000404l14ixv5r82",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-11T01:35:55.450Z",
    date_expiration: "2026-02-27T01:35:55.450Z",
    user_id: "cmn7utn0q553324l5ehh21pna",
  },
  {
    id: "cmn7u0t8j000504l1gxmqfjsq",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: true,
    date_exit: null,
    date_expiration: null,
    user_id: null,
  },
  {
    id: "cmn7u10es000604l12m61dlfs",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-24T01:35:55.450Z",
    date_expiration: "2026-04-07T01:35:55.450Z",
    user_id: "cmn7utn0q553324l5ehh21yua",
  },
  {
    id: "cmn7u157t000704l18d1m1kdg",
    category: "Popular products",
    thumbnail:
      "https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp",
    title: "If Only I Had Told Her",
    rating: 4.5,
    reviews: 121,
    available: false,
    date_exit: "2026-03-11T01:35:55.450Z",
    date_expiration: "2026-02-27T01:35:55.450Z",
    user_id: "cmn7utn0q553324l5ehh21yua",
  },
];

export default BOOKS;
