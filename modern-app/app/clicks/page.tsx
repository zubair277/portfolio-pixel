import { PhotographyGallery } from "../../components/PhotographyGallery";
import { cloudinaryConfig } from "../../lib/cloudinary";
import { photographs } from "../../lib/gallery";
export const metadata = {
  title: "Best clicks",
  description: "A collection of moments through my lens.",
};
export default function Clicks() {
  return (
    <PhotographyGallery
      photos={photographs}
      cloudName={cloudinaryConfig.cloudName}
    />
  );
}
