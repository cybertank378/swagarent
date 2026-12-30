// Files: src/sections/error/pages/RateLimitSection.tsx

import { RateLimitView } from "@/sections/error/organisms/RateLimitView";

interface RateLimitSectionProps {
    initialSeconds?: number;
}

export default function RateLimitSection({ initialSeconds = 60 }: RateLimitSectionProps) {
    return <RateLimitView initialSeconds={initialSeconds} />;
}
