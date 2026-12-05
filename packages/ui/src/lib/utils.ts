import { type ClassValue, clsx } from "clsx";
import { clsx as _clsxLite } from "clsx/lite";
import { twMerge } from "tailwind-merge";

export { clsx };

export const orUndefined = <T>(v: T) => {
    return v || undefined;
};

export function cn(...inputs: ClassValue[]) {
    return orUndefined(twMerge(clsx(inputs)));
}

export function clsxLite(...inputs: Parameters<typeof _clsxLite>) {
    return orUndefined(_clsxLite(...inputs));
}