import { getAllIcons } from "@/lib/icons";
import { IconLibrary } from "@/components/icon-library";

export default function LibraryPage() {
  const icons = getAllIcons();
  return <IconLibrary icons={icons} />;
}
