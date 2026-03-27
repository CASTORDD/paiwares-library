"use client";
import { UserProps } from "@/data/users";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Fragment } from "react/jsx-runtime";
import { redirect } from "next/navigation";

export default function UserList({ users }: { users: UserProps[] }) {
  return (
    <Fragment>
      <div className="max-w-200 mx-auto">
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-25">Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-center">Books</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow
                key={`us-${user.id}-${index}`}
                className="cursor-pointer"
                onClick={() => redirect(`/users/${user.id}`)}
              >
                <TableCell className="font-semibold">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="text-center">
                  {user.books.length}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Fragment>
  );
}
