import USERS_LIST from "@/data/users";
import { Fragment } from "react/jsx-runtime";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import BOOKS from "@/data/books";
import Image from "next/image";
import { EyeIcon, StarIcon } from "lucide-react";
import ExpiredFlag from "@/components/expired-flag";
import { isExpired } from "@/utils/isExpired";

interface UserPageProps {
  params: Promise<{ userId: string }>;
}

export default async function UserPage({ params }: UserPageProps) {
  const { userId } = await params;

  const user = USERS_LIST.find((user) => user.id === userId);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-2xl font-bold text-gray-600">User not found</h1>
      </div>
    );
  }

  const books = BOOKS.filter((book) => book.user_id === userId);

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
                <BreadcrumbLink href="/users">Users</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{user?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="w-full flex max-sm:flex-col justify-center gap-6 pt-4 px-4">
        <div className="relative w-full md:max-w-75 flex flex-col gap-2">
          <div className="flex flex-col gap-1 bg-slate-100 p-4 rounded-lg">
            <small className="text-slate-400">The user is</small>
            <h2 className="text-slate-600 text-2xl font-semibold">
              {user?.name}
            </h2>
            <p className="text-slate-500">{user?.email}</p>
          </div>
        </div>
        {books.length > 0 && (
          <div className="flex flex-col gap-6 rounded-lg">
            {books.map((bk) => (
              <div key={bk.id} className="relative flex gap-4 items-center">
                <div className="max-h-30 flex justify-center">
                  <Image
                    src={`https://serpapi.com/searches/69c53ce25e3494145cf84eb3/images/LfP6ZYSp7Y8J4V3JfYPsHjfPxRuht2XCFcN6Ic6U6E8.webp`}
                    alt="Leve uma vida com estilo"
                    height={0}
                    width={0}
                    sizes="100vw"
                    className="h-auto w-full max-w-20"
                  />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <h3 className="text-lg text-slate-600 font-medium">
                    {bk.title}
                  </h3>
                  <div className="flex gap-4 justify-center">
                    <div className="flex gap-1 items-center">
                      <StarIcon className="size-5 text-orange-400" />
                      <span className="text-slate-500">{bk.rating}</span>
                    </div>
                    <div className="flex gap-1 items-center">
                      <EyeIcon className="size-5 text-indigo-400" />
                      <span>{bk.reviews}</span>
                    </div>
                  </div>
                  {bk.date_exit && isExpired(bk.date_exit) && (
                    <ExpiredFlag className="relative w-full text-center py-1 top-0 right-0 mt-1">
                      Expired
                    </ExpiredFlag>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Fragment>
  );
}
