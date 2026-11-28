const staticExport = process.env.AAGNYA_STATIC_EXPORT === "1";

export default {
  ...(staticExport && { output: "export", trailingSlash: true }),
  images: { unoptimized: true },
};
