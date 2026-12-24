const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Path to a page or a section of one, e.g. "/about-us/#logo". */
export const page = (path: string) => `${base}${path}`;

/** Path to a file in public/assets. Plain <img> tags do not get Next's basePath. */
export const asset = (path: string) => `${base}/assets/${path}`;
