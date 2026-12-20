export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/.htaccess");

  eleventyConfig.addFilter("dataIso", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "_site" },
  };
}
