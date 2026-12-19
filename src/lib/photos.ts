const imageModules = import.meta.glob<string>("../assets/photos/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

const imagePaths = Object.keys(imageModules);

export const photos = imagePaths
  .filter((path) => path.endsWith("-small.webp"))
  .map((thumbnailPath) => {
    const id = thumbnailPath.split("/").at(-1)?.replace("-small.webp", "") ?? "";
    const fullPath = imagePaths.find((path) => path.endsWith(`/${id}.webp`));

    return fullPath
      ? {
          id,
          thumbnail: imageModules[thumbnailPath]!,
          full: imageModules[fullPath]!,
          alt: id.replaceAll("-", " "),
        }
      : null;
  })
  .filter((photo) => photo !== null);
