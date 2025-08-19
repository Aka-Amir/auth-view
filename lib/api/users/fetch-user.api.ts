import { HttpClient } from "@/lib/http/http.util";
import type { BaseListResponse } from "../@types/base-response.type";
import type { UserType } from "./@types/user.type";

export async function fetchUser(): Promise<UserType> {
  const response = await HttpClient.getInstance().get<
    BaseListResponse<UserType>
  >("", {
    params: {
      results: 1,
      nat: "us`",
    },
  });
  if (!response.data.results.length) throw new Error("No user found");
  return response.data.results[0];
}
