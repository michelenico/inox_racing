const globalForMedia = globalThis as unknown as {
  __inoxMediaStore?: Map<string, { body: Buffer; contentType: string }>;
};

export const mediaStore =
  globalForMedia.__inoxMediaStore ??
  (globalForMedia.__inoxMediaStore = new Map<string, { body: Buffer; contentType: string }>());
