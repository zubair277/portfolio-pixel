import { Resume } from "../../components/Content";
import { pageMetadata } from "../../lib/profile";
export const metadata = pageMetadata("Resume", "/resume/");
export default function ResumePage() {
  return <Resume />;
}
