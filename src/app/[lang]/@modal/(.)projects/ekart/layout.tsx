import { getDictionary } from "@/i18n/dictionaries";
import { ComponentModal } from "@/components/ComponentModal";

// The popup frame stays open while previous/next swap the assembly inside it
export default async function ModalLayout({ children }: { children: React.ReactNode }) {
  const { dict } = await getDictionary();
  return <ComponentModal closeLabel={dict.components.close}>{children}</ComponentModal>;
}
