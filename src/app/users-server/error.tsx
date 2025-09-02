"use client";

import { useEffect } from "react";

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.log(`${error}`);
  }, [error]);

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="text-2xl text-red-500">Error fetching users data</div>
    </div>
  );
}
