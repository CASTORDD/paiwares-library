export interface UserProps {
  id: string;
  name: string;
  email: string;
  books: string[];
}

const USERS_LIST: UserProps[] = [
  {
    id: "cmn7utn0q000004l5eqk21pna",
    name: "John Doe",
    email: "john@example.com",
    books: ["cmn7tzq7e000004l1ebrlbmrv"],
  },
  {
    id: "cmn7utn0q000224l5eqk21pna",
    name: "Mary Doe",
    email: "mary@example.com",
    books: ["cmn7tzv3m000104l1hdgqbwtr", "cmn7tzv3m000104l1hdgqbwtr"],
  },
  {
    id: "cmn7utn0q003324l5eqk21pna",
    name: "Cleyto Frango",
    email: "cleyto@example.com",
    books: [],
  },
  {
    id: "cmn7utn0q553324l5eqk21pna",
    name: "Chester Treco",
    email: "chester@example.com",
    books: [],
  },
  {
    id: "cmn7utn0q553324l5ehh21pna",
    name: "Rudelia Machita",
    email: "rudelia@example.com",
    books: ["cmn7u0npi000404l14ixv5r82"],
  },
  {
    id: "cmn7utn0q553324l5ehh21yua",
    name: "Cleverton Macio",
    email: "cleverton@example.com",
    books: ["cmn7u10es000604l12m61dlfs", "cmn7u157t000704l18d1m1kdg"],
  },
];

export default USERS_LIST;
