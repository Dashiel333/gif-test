// import { z } from "zod";
// import type { Gif } from "./types";

// export const GiphyResponseSchema = z.object({
//   data: z.array(
//     z.object({
//       id: z.string(),
//       title: z.string(),
//       username: z.string(),
//       import_datetime: z.string(),
//       images: z.object({
//         fixed_height: z.object({ url: z.string() }),
//         original: z.object({ url: z.string() }),
//       }),
//     })
//   ),
// });

export interface Gif {
  id: string;
  title?: string;
  username?: string;
  import_datetime?: string;
  images: {
    original: { url: string };
    fixed_height: { url: string };
  };
}