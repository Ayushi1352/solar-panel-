/** Links to other sites open in a new tab; page, phone and e-mail links stay in this one */
export const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Whether a menu link belongs to the page being shown ("/services" is current on every service page too) */
export const isCurrent = (url: string, pathname: string) => (url === "/" ? pathname === "/" : pathname === url || pathname.startsWith(`${url}/`));
