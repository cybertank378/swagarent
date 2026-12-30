// Files: src/app/(public)/contact/page.tsx

import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import ContactPage from "@/sections/contact/pages/ContactPage";

export const dynamic = "force-dynamic";

export default async function Page() {
    const siteSetting = await getSiteSetting();
    return <ContactPage siteSetting={siteSetting} />;
}
