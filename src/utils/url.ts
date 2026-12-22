export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|\/\/)/.test(path)) {
    return path;
  }

  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

  if (path === "/" || path === "") {
    return base ? `${base}/` : "/";
  }

  if (path.startsWith("/#")) {
    return base ? `${base}/${path.slice(1)}` : path;
  }

  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
