"use server";

import { readYearbook } from "./catalog";

export async function readYearbookEdition(slug: string) {
  return readYearbook(slug);
}
