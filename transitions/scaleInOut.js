export default function scaleInOut() {
  document.documentElement.animate(
    [
      {
        opacity: 1,
        // scale: 1,
        transform: "translateY(0)",
      },

      {
        opacity: 0.4,
        // scale: 0.9,
        transform: "translateY(-200px)",
      },
    ],
    {
      duration: 1000,
      easing: "cubic-bezier(0.87, 0, 0.13, 1.0)",
      fill: "forwards",
      pseudoElement: "::view-transition-old(root)",
    },
  );

  document.documentElement.animate(
    [
      {
        transform: "translateY(100%)",
      },

      {
        transform: "translateY(0)",
      },
    ],
    {
      duration: 1000,
      easing: "cubic-bezier(0.87, 0, 0.13, 1.0)",
      fill: "forwards",
      pseudoElement: "::view-transition-new(root)",
    },
  );
}
