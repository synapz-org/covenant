export default function opacity() {
  document.documentElement.animate(
    [
      {
        opacity: 1,
      },

      {
        opacity: 0,
      },
    ],
    {
      duration: 600,
      easing: "cubic-bezier(0.87, 0, 0.13, 1.0)",
      fill: "forwards",
      pseudoElement: "::view-transition-old(root)",
    },
  );

  document.documentElement.animate(
    [
      {
        opacity: 0,
      },

      {
        opacity: 1,
      },
    ],
    {
      duration: 600,
      delay: 300,
      easing: "cubic-bezier(0.87, 0, 0.13, 1.0)",
      fill: "backwards",
      pseudoElement: "::view-transition-new(root)",
    },
  );
}
