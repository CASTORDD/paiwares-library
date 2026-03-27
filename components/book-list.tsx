"use client";
import { EyeIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { useQueryState } from "nuqs";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

import daysjs from "dayjs";
import { BookProps } from "@/data/books";
import ExpiredFlag from "./expired-flag";
import { Fragment } from "react/jsx-runtime";

import {
  PageButton,
  PaginationContent,
  PaginationRoot,
} from "@/components/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { isExpired } from "@/utils/isExpired";

export default function BookList({ books }: { books: BookProps[] }) {
  const [booksPerPage, setbooksPerPage] = useQueryState("per", {
    defaultValue: "5",
  });
  const [currentPage, setCurrentPage] = useQueryState("page", {
    defaultValue: "1",
  });

  // const totalBooks = 5;
  // const setCurrentPage = 5;
  // const currentPage = 5;
  // const todosPerPage = 5;
  const pageNumbers: number[] = [];
  for (let i = 1; i <= Math.ceil(books.length / Number(booksPerPage)); i++) {
    pageNumbers.push(i);
  }

  return (
    <Fragment>
      <div className="max-h-[calc(100vh-90px)] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 p-4 overflow-auto pb-20">
        {books.map((book, index) => (
          <div
            key={`bk-${index}`}
            className="relative w-full md:max-w-75 flex flex-col gap-2 border border-slate-200 p-4 rounded-lg"
          >
            <div className="max-h-50 flex justify-center">
              <Image
                src={`https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp`}
                alt="Leve uma vida com estilo"
                height={0}
                width={0}
                sizes="100vw"
                className="h-auto w-full max-w-30"
              />
            </div>
            <h2 className="text-xl text-center text-slate-600 font-semibold">
              {book.title}
            </h2>
            <div className="flex gap-4 justify-center">
              <div className="flex gap-1 items-center">
                <StarIcon className="size-5 text-orange-400" />
                <span className="text-slate-500">{book.rating}</span>
              </div>
              <div className="flex gap-1 items-center">
                <EyeIcon className="size-5 text-indigo-400" />
                <span>{book.reviews}</span>
              </div>
            </div>
            <Button
              className={cn(
                "h-12 text-2xl mt-2 cursor-pointer",
                `${!book.available ? "bg-slate-600" : null}`,
              )}
              asChild
            >
              <Link href={`/books/${book.id}`}>
                {book.available ? "Available" : "Unavailable"}
              </Link>
            </Button>
            {book.date_exit && isExpired(book.date_exit) && (
              <ExpiredFlag>Expired</ExpiredFlag>
            )}
          </div>
        ))}
      </div>
      <PaginationRoot>
        <PaginationContent>
          {pageNumbers.map((number) => (
            <PageButton
              key={number}
              onClick={() => setCurrentPage(String(number))}
              className={cn(
                `${currentPage === String(number) ? "bg-slate-600 text-white hover:bg-slate-500" : null}`,
              )}
            >
              {number}
            </PageButton>
          ))}
          <div className="pl-4">
            <Select onValueChange={(val) => setbooksPerPage(val)}>
              <SelectTrigger className="w-full h-12! px-4 bg-white">
                <SelectValue placeholder={`${booksPerPage} per page`} />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="5">5 per page</SelectItem>
                  <SelectItem value="10">10 per page</SelectItem>
                  <SelectItem value="20">20 per page</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </PaginationContent>
      </PaginationRoot>
    </Fragment>
  );
}
