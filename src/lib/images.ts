/** Resize/auto-format Cloudinary URLs. Leaves non-Cloudinary URLs unchanged. */
export function cdn(url: string, width: number, extra = ''): string {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  const clean = url.split('?')[0];
  const transforms = ['f_auto', 'q_auto', 'c_limit', `w_${width}`, extra]
    .filter(Boolean)
    .join(',');
  // Replace a previous transform segment if we already injected one.
  if (/\/upload\/f_auto,q_auto[^/]*\//.test(clean)) {
    return clean.replace(/\/upload\/[^/]+\//, `/upload/${transforms}/`);
  }
  return clean.replace('/upload/', `/upload/${transforms}/`);
}

export function cdnSrcSet(url: string, widths: number[]): string {
  return widths.map((w) => `${cdn(url, w)} ${w}w`).join(', ');
}
