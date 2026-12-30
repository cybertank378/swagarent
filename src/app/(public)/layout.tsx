//Files: src/app/(public)/layout.tsx
import type { ReactNode } from "react";

import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";
import Layout from "@/shared/ui/layout/front/Layout";

/* =========================================================
 TYPES
========================================================= */

interface Props {
    children: ReactNode;
}

/* =========================================================
 PUBLIC LAYOUT
========================================================= */

export default async function PublicLayout({ children }: Props) {
    const siteSetting = await getSiteSetting();
    return <Layout siteSetting={siteSetting}>{children}</Layout>;
}
