export default function manifest() {
  return {
    name: "Covenant",
    short_name: "Covenant",
    description: "One Covenant, Many Orders.",
    start_url: "/",
    display: "standalone",
    icons: [
      {
        src: "/icon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    theme_color: "#0701FB",
    background_color: "#F5F5F5",
  };
}
