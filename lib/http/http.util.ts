import axios, { Axios } from "axios";

export class HttpClient {
  private static _instance: Axios;

  private constructor() {}
  public static getInstance() {
    if (!HttpClient._instance)
      HttpClient._instance = axios.create({
        baseURL: "https://randomuser.me/api/",
        headers: {
          "Content-Type": "application/json",
        },
      });

    return HttpClient._instance;
  }
}
