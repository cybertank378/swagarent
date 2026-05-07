//Files: src/app/(public)/layout.tsx
import type {
    ReactNode,
} from "react";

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

export default function PublicLayout({
                                         children,
                                     }: Props) {
    return (
        <Layout>
            {children}
        </Layout>
    );
}