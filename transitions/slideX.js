export default function slideX() {
    document.documentElement.animate(
      [
        {
          transform: "translateX(0)",
        },
  
        {
          transform: "translateX(-100%)",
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
          transform: "translateX(100%)",
        },
  
        {
          transform: "translateX(0)",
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