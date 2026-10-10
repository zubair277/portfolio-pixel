export type Photograph = {
  id: string;
  publicId: string;
  title: string;
  description?: string;
  alt: string;
  width: number;
  height: number;
  category?: string;
};

/** Add your own uploaded photographs here. Array order is gallery order. */
export const photographs: readonly Photograph[] = [];
