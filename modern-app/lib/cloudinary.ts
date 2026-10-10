/** Public delivery configuration only. Never put an API key/secret here. */
export const cloudinaryConfig = {
  cloudName: "",
};

export function cloudinaryImageUrl(
  cloudName: string,
  publicId: string,
  variant: "thumbnail" | "viewer",
  width = variant === "thumbnail" ? 640 : 2400,
): string | null {
  const segments = publicId.trim().split("/");
  if (
    !/^[a-zA-Z0-9_-]+$/.test(cloudName) ||
    !publicId.trim() ||
    segments.some(
      (segment) => !segment || segment === "." || segment === "..",
    ) ||
    /[?:#\\]/.test(publicId) ||
    !Number.isInteger(width) ||
    width < 1 ||
    width > 4096
  )
    return null;
  const transform =
    variant === "thumbnail"
      ? `c_fill,g_auto,w_${width},h_${Math.round((width * 3) / 4)},f_auto,q_auto`
      : `c_limit,w_${width},h_2400,f_auto,q_auto`;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transform}/${segments.map(encodeURIComponent).join("/")}`;
}
