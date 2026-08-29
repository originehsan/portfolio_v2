import { MoreWorkPage } from "@/app/_pages/work/more-work-page";
import { getMoreWorkMetadata } from "@/lib/metadata";

export const metadata = getMoreWorkMetadata("en");

export default function EnglishMoreWorkPage() {
  return <MoreWorkPage locale="en" />;
}
