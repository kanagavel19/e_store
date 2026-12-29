export function navigate(){window.dispatchEvent(new Event("routechange"))}
export function currentRoute(){const raw=location.hash.replace(/^#/, "")||"/";return raw.split("?")[0]}
