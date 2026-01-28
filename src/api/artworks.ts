import type { ApiResponse } from "../types/artwork";

export async function fetchArtworks(page: number): Promise<ApiResponse> {
  const response = await fetch(
    `https://api.artic.edu/api/v1/artworks?page=${page}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch artworks");
  }

  return response.json();
}
