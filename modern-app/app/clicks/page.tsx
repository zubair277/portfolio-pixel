import { PhotographyGallery } from "../../components/PhotographyGallery";
import { cloudinaryConfig } from "../../lib/cloudinary";
import { photographs } from "../../lib/gallery";
import { pageMetadata } from "../../lib/profile";
export const metadata = pageMetadata(
  "Best clicks",
  "/clicks/",
  "A collection of moments through Sayed Zubair’s lens.",
);
export default function Clicks() {
  return (
    <PhotographyGallery
      photos={photographs}
      cloudName={cloudinaryConfig.cloudName}
    />
  );
}
