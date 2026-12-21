import { Skeleton } from "@stjohns/ui";

export default function Loading() {
  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-8 md:px-8 md:py-12">
      <Skeleton className="h-[220px] w-full md:h-[380px]" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-9 w-3/4 max-w-[460px]" />
        <Skeleton className="h-5 w-full max-w-[520px]" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    </div>
  );
}
