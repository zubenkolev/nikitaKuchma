import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "kl3vg9h7",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});