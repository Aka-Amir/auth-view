"use client";
import { LocalStorageKeys } from "@/lib/constants/localstorage-keys.constants";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const userInfo = window.localStorage.getItem(LocalStorageKeys.USER_INFO);
    if (!userInfo) router.push("/auth");
  }, [router]);

  return <></>;
}
