import LIST from "@/data/books";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { EyeIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react/jsx-runtime";

import daysjs from "dayjs";
import ExpiredFlag from "@/components/expired-flag";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import USERS_LIST from "@/data/users";
import SelectUser from "@/components/select-user";

interface BookPageProps {
  params: Promise<{ bookId: string }>;
}

export default async function BookPage({ params }: BookPageProps) {
  const { bookId } = await params;
  const book = LIST.find((bk) => bk.id === bookId);

  if (!book) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-2xl font-bold text-gray-600">Book not found</h1>
      </div>
    );
  }

  const user = USERS_LIST.find((us) => us.id === book?.user_id);

  return (
    <Fragment>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/books">Books</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{book.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="w-full flex max-sm:flex-col justify-center gap-4 pt-4 px-4">
        <div className="relative w-full md:max-w-75 flex flex-col gap-2 border border-slate-200 p-4 rounded-lg">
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
          {daysjs(new Date()).diff(new Date(book.date_exit || ""), "day") >
            14 && <ExpiredFlag />}
        </div>
        <div className="relative w-full md:max-w-75 flex flex-col gap-2">
          {!book.available && (
            <div className="flex flex-col gap-1 bg-slate-100 p-4 rounded-lg">
              <small className="text-slate-400">The book is with</small>
              <h2 className="text-slate-600 text-2xl font-semibold">
                {user?.name}
              </h2>
              <p className="text-slate-500">{user?.email}</p>
            </div>
          )}
          {book.available && (
            <div className="flex flex-col gap-1 bg-slate-100 p-4 rounded-lg">
              <SelectUser />
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
}
