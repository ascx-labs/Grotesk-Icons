import { getAllIcons } from "@/lib/icons";
import { IconLibraryClient } from "@/components/icon-library/client";

export default function LibraryPage() {
  return <IconLibraryClient icons={getAllIcons()} />;
}
