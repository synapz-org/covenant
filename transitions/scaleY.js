export default function scaleY() {
    document.documentElement.animate(
      [
        {
          transform: "scaleY(1)",
          transformOrigin: "top",
        },
  
        {
          transform: "scaleY(0)",
          transformOrigin: "top",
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
          transform: "scaleY(0)",
          transformOrigin: "bottom",
        },
  
        {
          transform: "scaleY(1)",
          transformOrigin: "bottom",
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