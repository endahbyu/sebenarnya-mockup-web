/** Path to a file in public/assets. Plain <img> tags do not get Next's basePath. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/${path}`;
