"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/organisms/auth-form";

export default function AuthPage() {
  const router = useRouter();

  const onSuccess = () => {
    router.push("/dashboard");
  };

  return <AuthForm onSuccess={onSuccess} />;
}
