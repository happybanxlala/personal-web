'use client';

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// FIXME: router push to redirect to the same page is bad practice
export default function TrekTwDaily() {
  const router = useRouter();

  router.push('/circle-trek/taiwan');

  return null;
}