export function formatDate(date: Date | string, locale = "id-ID"): string {
    return new Date(date).toLocaleDateString(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export function daysBetween(start: Date, end: Date): number {
    const msInDay = 1000 * 60 * 60 * 24;
    return Math.ceil((end.getTime() - start.getTime()) / msInDay);
}
