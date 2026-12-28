const longDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" });

export const formatDate = (iso: string) => longDate.format(new Date(iso));
