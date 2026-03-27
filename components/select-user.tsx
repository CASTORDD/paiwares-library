"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import USERS_LIST from "@/data/users";
import { useState } from "react";
import { Button } from "./ui/button";
import { LoaderCircleIcon } from "lucide-react";
import { toast } from "sonner";

export default function SelectUser() {
  const [userSelected, setUserSelected] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const userss = USERS_LIST;

  function handlesave() {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Book assigned to user with ID: ${userSelected}`);
    }, 2000);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Select onValueChange={(e) => setUserSelected(e)}>
          <SelectTrigger className="w-full bg-white">
            <SelectValue placeholder="Select a user" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {/* <SelectLabel>Users</SelectLabel> */}
              {userss.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Button disabled={!userSelected} onClick={handlesave}>
          Save
        </Button>
      </div>
      {isLoading && (
        <div className="w-full flex justify-center">
          <LoaderCircleIcon className="size-6 text-blue-500 animate-spin" />
        </div>
      )}
    </div>
  );
}
