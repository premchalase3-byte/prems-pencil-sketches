export type TutorialStep = {
  stepNumber: number;
  title: string;
  instruction: string;
  tips: string[];
};

export type Tutorial = {
  slug: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  estimatedMinutes: number;
  materials: string[];
  steps: TutorialStep[];
  tags: string[];
};

export const tutorials: Tutorial[] = [
  {
    slug: "understanding-your-pencils",
    title: "Understanding Your Pencils",
    description:
      "Learn the difference between H, HB, and B pencils. Discover which grade to use for outlines, mid-tones, and deep shadows, and practise creating a value scale.",
    difficulty: "beginner",
    category: "Fundamentals",
    estimatedMinutes: 20,
    materials: [
      "2H pencil",
      "HB pencil",
      "2B pencil",
      "4B pencil",
      "6B pencil",
      "Smooth drawing paper (A4)",
      "Kneaded eraser",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Gather your pencils",
        instruction:
          "Lay out pencils from hardest (2H) to softest (6B). Sharpen each one to a fine point. Notice how the harder leads feel slimmer and the softer leads feel thicker and darker even without pressing.",
        tips: [
          "If you only have one pencil, an HB is a good all-purpose start.",
          "Rotate the pencil as you sharpen to get an even point.",
        ],
      },
      {
        stepNumber: 2,
        title: "Draw test swatches",
        instruction:
          "Draw a small 2 cm square for each pencil. Fill each square with even, light strokes using consistent pressure. Label each square with the pencil grade. Compare the value range from lightest (2H) to darkest (6B).",
        tips: [
          "Keep your pressure steady — the goal is to see the pencil's natural darkness, not your pressing force.",
          "Use long, overlapping strokes in the same direction.",
        ],
      },
      {
        stepNumber: 3,
        title: "Create a 5-step value scale",
        instruction:
          "Draw five connected rectangles in a horizontal row. Using only your HB pencil, fill them in from white (paper tone) through to as dark as you can get. Each box should be clearly one step darker than the last.",
        tips: [
          "Start with the darkest box — apply multiple layers to build up graphite.",
          "Leave the first box blank for the lightest value.",
          "Squint at your scale to judge whether the steps are even.",
        ],
      },
      {
        stepNumber: 4,
        title: "Build a multi-pencil value scale",
        instruction:
          "Now create a 7-step value scale using different pencils. Use 2H for the lightest values, HB for mid-tones, and progress through 2B, 4B, 6B for the darks. Blend where pencil grades overlap to create smooth transitions.",
        tips: [
          "The transition between pencil grades should look seamless.",
          "Layer softer pencils over harder ones — never the reverse, as hard pencils can groove the paper.",
        ],
      },
      {
        stepNumber: 5,
        title: "Practise pressure control",
        instruction:
          "Pick your HB pencil. Draw a single long line from left to right, starting with almost no pressure and gradually increasing to heavy pressure. Try to create a smooth gradient along the line's length.",
        tips: [
          "Hold the pencil further from the tip for lighter lines.",
          "Move your whole arm, not just your fingers.",
          "Repeat this exercise 5–10 times to build muscle memory.",
        ],
      },
    ],
    tags: ["pencils", "value", "fundamentals", "materials"],
  },
  {
    slug: "basic-shapes-and-forms",
    title: "Basic Shapes and 3D Forms",
    description:
      "Every complex subject — faces, hands, objects — is built from simple shapes. Learn to draw circles, squares, and triangles, then transform them into spheres, cubes, and cones with shading.",
    difficulty: "beginner",
    category: "Fundamentals",
    estimatedMinutes: 30,
    materials: [
      "HB pencil",
      "2B pencil",
      "Drawing paper (A4)",
      "Eraser",
      "Ruler (optional)",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Draw basic flat shapes",
        instruction:
          "Draw a circle, a square, and a triangle, each about 5 cm across. Focus on keeping lines smooth and shapes symmetrical. For the circle, use your whole arm in a continuous motion rather than short sketchy lines.",
        tips: [
          "Ghost the shape with a hovering pencil before making a mark.",
          "Rotate the paper to find the most comfortable angle for curves.",
        ],
      },
      {
        stepNumber: 2,
        title: "Turn the circle into a sphere",
        instruction:
          "Imagine a light source above-left. Draw a curved shadow line about one-third from the right edge of the circle. Shade the right side progressively darker using your 2B pencil. Leave a small highlight area at the upper left unshaded.",
        tips: [
          "The shadow edge should be soft, not a hard line — fade it with light overlapping strokes.",
          "Add a cast shadow below and to the right of the sphere.",
        ],
      },
      {
        stepNumber: 3,
        title: "Turn the square into a cube",
        instruction:
          "Draw two overlapping squares offset diagonally, then connect the corresponding corners. You now have a cube in two-point perspective. Shade the top face lightest, the front face medium, and the side face darkest.",
        tips: [
          "Each face should have a distinct, uniform value — this creates the illusion of three planes.",
          "Keep your strokes following the direction of each face.",
        ],
      },
      {
        stepNumber: 4,
        title: "Turn the triangle into a cone",
        instruction:
          "Draw a triangle with a slight curve at the base. Shade it like the sphere: lighter on the side facing the light and gradually darker on the opposite side. The shading should curve around the form, following the cone's surface.",
        tips: [
          "Shade with curved strokes that follow the contour of the cone.",
          "Add a small ellipse at the base to suggest the circular bottom.",
        ],
      },
      {
        stepNumber: 5,
        title: "Compose a still life of forms",
        instruction:
          "Arrange your sphere, cube, and cone in a simple still-life composition. Draw them overlapping slightly, with consistent lighting from the same direction. Add cast shadows where objects block the light from reaching the surface beneath.",
        tips: [
          "Cast shadows are darkest right at the base of the object.",
          "Objects close together may reflect light onto each other — leave those shadow areas slightly lighter.",
        ],
      },
    ],
    tags: ["shapes", "forms", "shading", "light", "fundamentals"],
  },
  {
    slug: "grid-method-fundamentals",
    title: "The Grid Method for Accurate Drawing",
    description:
      "The grid method is the most reliable way to transfer proportions from a reference photo to your drawing paper. Learn to set up and use a grid for precise placement of features.",
    difficulty: "beginner",
    category: "Techniques",
    estimatedMinutes: 40,
    materials: [
      "HB pencil",
      "Ruler",
      "Drawing paper (A4)",
      "Printed reference photo",
      "Eraser",
      "Light-coloured pencil or erasable pen for grid lines",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Choose and prepare your reference",
        instruction:
          "Print your reference photo at a clear size (at least 10×15 cm). Choose a subject with clear shapes — a simple portrait, animal, or still life works well for your first grid drawing.",
        tips: [
          "Higher contrast photos are easier for beginners.",
          "Avoid photos with complex backgrounds initially.",
        ],
      },
      {
        stepNumber: 2,
        title: "Draw the grid on your reference",
        instruction:
          "Using a ruler, draw a grid of evenly spaced lines over your printed reference. For a 10×15 cm photo, 1 cm squares work well (10 columns × 15 rows). Number the columns and letter the rows for easy reference.",
        tips: [
          "Use a fine pen or light-coloured pencil so the grid lines do not obscure the image.",
          "If you do not want to draw on the photo, place a transparent overlay.",
        ],
      },
      {
        stepNumber: 3,
        title: "Draw the grid on your drawing paper",
        instruction:
          "Draw the same number of grid squares on your drawing paper, scaled to your desired output size. For a 2× enlargement of a 10×15 cm photo, draw 2 cm squares (20 columns × 30 rows). Use very light lines — these will be erased later.",
        tips: [
          "Use the Grid Calculator tool to compute exact dimensions for your paper size.",
          "Draw grid lines as faintly as possible — just visible enough to guide you.",
        ],
      },
      {
        stepNumber: 4,
        title: "Transfer the outline, square by square",
        instruction:
          "Working one grid square at a time, copy what you see in each square of the reference onto the corresponding square of your paper. Focus on lines, edges, and shapes within each small square — not the overall picture.",
        tips: [
          "Start from the top-left and work systematically.",
          "Look at where lines enter and exit each square — this is more accurate than trying to draw whole features at once.",
          "Step back frequently to check the overall proportions.",
        ],
      },
      {
        stepNumber: 5,
        title: "Refine and erase the grid",
        instruction:
          "Once all major outlines are transferred, refine the lines and add details. Carefully erase the grid lines with a kneaded eraser, pressing gently to avoid damaging your drawing. Clean up any remaining grid marks.",
        tips: [
          "Erase grid lines before adding shading — graphite over erased lines can look smudgy.",
          "Use a kneaded eraser dabbed lightly rather than rubbed back and forth.",
        ],
      },
      {
        stepNumber: 6,
        title: "Begin shading",
        instruction:
          "With the grid gone and outlines clean, begin shading from the darkest areas to the lightest. Build up values gradually with multiple light layers rather than pressing hard.",
        tips: [
          "Squint at both reference and drawing to compare overall tonal patterns.",
          "Work on the entire drawing simultaneously — do not finish one area before starting others.",
        ],
      },
    ],
    tags: ["grid", "proportions", "transfer", "accuracy", "technique"],
  },
  {
    slug: "drawing-a-realistic-eye",
    title: "Drawing a Realistic Eye",
    description:
      "The eye is the focal point of any portrait. Learn to draw a realistic eye with accurate proportions, detailed iris rendering, and lifelike reflections.",
    difficulty: "intermediate",
    category: "Portrait Features",
    estimatedMinutes: 45,
    materials: [
      "HB pencil",
      "2B pencil",
      "4B pencil",
      "6B pencil",
      "Drawing paper",
      "Kneaded eraser",
      "Blending stump",
      "Reference photo of an eye",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Sketch the basic eye shape",
        instruction:
          "Draw a horizontally oriented almond shape. The inner corner (near the nose) should be slightly lower and more pointed. The outer corner should be slightly higher. The top lid has a more pronounced curve than the bottom lid.",
        tips: [
          "The eye is roughly the same width as the gap between both eyes.",
          "Start with light, loose guidelines — do not commit to dark lines yet.",
        ],
      },
      {
        stepNumber: 2,
        title: "Place the iris and pupil",
        instruction:
          "Draw a circle for the iris, partially covered by the upper eyelid. The top of the iris typically touches or is slightly hidden by the upper lid. Add a smaller circle in the centre for the pupil. Mark a small highlight circle in the pupil area — this represents the light reflection and must stay white.",
        tips: [
          "The iris is not a perfect circle — the eyelids cut off portions at the top and sometimes the bottom.",
          "Place the highlight before shading so you remember to preserve it.",
        ],
      },
      {
        stepNumber: 3,
        title: "Shade the iris",
        instruction:
          "Using your 2B pencil, draw fine lines radiating outward from the pupil to the edge of the iris. Leave some lines slightly darker and others lighter to create a natural fibrous texture. Darken the outer ring of the iris with your 4B pencil.",
        tips: [
          "The iris is darkest around its outer edge and directly around the pupil.",
          "Leave tiny gaps between radiating lines for a natural, organic look.",
        ],
      },
      {
        stepNumber: 4,
        title: "Darken the pupil and add depth",
        instruction:
          "Fill in the pupil with your 6B pencil to make it very dark, carefully avoiding the highlight spot. Add a shadow under the upper eyelid that falls across the top of the iris — this is called the 'lid shadow' and adds significant depth.",
        tips: [
          "The pupil should be the darkest value in your entire drawing.",
          "The lid shadow is a soft gradient, not a hard edge.",
        ],
      },
      {
        stepNumber: 5,
        title: "Draw the eyelids and skin",
        instruction:
          "Shade the skin around the eye. The upper lid has a crease above it — shade the fold area slightly darker. The lower lid has a small thickness visible between the lash line and the eyeball. Add subtle wrinkles and skin texture with light strokes.",
        tips: [
          "Skin around the eye is not flat — look for the planes of the brow bone, cheek, and nose bridge.",
          "Use a blending stump to smooth the skin tones.",
        ],
      },
      {
        stepNumber: 6,
        title: "Add eyelashes",
        instruction:
          "Draw upper lashes curving upward and outward from the lid line. Each lash should taper from thick at the base to thin at the tip. Use quick, confident strokes. Lower lashes are shorter and sparser — draw them pointing slightly downward.",
        tips: [
          "Eyelashes grow in clusters, not evenly spaced.",
          "Upper lashes curve in a C-shape; they are not straight lines.",
          "Less is more — too many lashes look unnatural.",
        ],
      },
      {
        stepNumber: 7,
        title: "Add the eyebrow",
        instruction:
          "Above the eye, sketch the brow shape lightly. Fill in with short hair-like strokes following the natural direction of brow hair — generally upward near the nose and flattening toward the outer edge. Build up density gradually.",
        tips: [
          "Brow hairs have a direction — study your reference carefully.",
          "The brow is densest in the middle and thins toward the outer edge.",
        ],
      },
    ],
    tags: ["eye", "portrait", "detail", "realism", "intermediate"],
  },
  {
    slug: "shading-a-sphere-masterclass",
    title: "Shading a Sphere: Light and Shadow Masterclass",
    description:
      "A deep dive into rendering a perfectly shaded sphere. Understand core shadow, reflected light, cast shadow, and the highlight — the foundation of realistic rendering on any rounded surface.",
    difficulty: "beginner",
    category: "Light & Shadow",
    estimatedMinutes: 35,
    materials: [
      "HB pencil",
      "2B pencil",
      "4B pencil",
      "Drawing paper",
      "Blending stump or tissue",
      "Kneaded eraser",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Draw a clean circle",
        instruction:
          "Draw a circle approximately 8 cm in diameter. Use light, continuous arm motions. Ghost the circle several times before committing to the line. If needed, lightly trace around a circular object, then freehand-refine the outline.",
        tips: [
          "Rotate the page to whatever angle feels natural for drawing curves.",
          "Use your elbow and shoulder rather than your wrist for a smoother circle.",
        ],
      },
      {
        stepNumber: 2,
        title: "Identify the five tonal zones",
        instruction:
          "Lightly mark the following zones on your sphere: (1) Highlight — the brightest spot where light hits directly. (2) Light mid-tone — the area surrounding the highlight. (3) Core shadow — the band of darkest shadow on the sphere itself. (4) Reflected light — a narrow lighter strip at the very edge, opposite the light. (5) Cast shadow — the shadow the sphere casts on the surface below.",
        tips: [
          "The core shadow is not at the edge of the sphere — it sits slightly inward.",
          "Reflected light is lighter than the core shadow but darker than the lit side.",
        ],
      },
      {
        stepNumber: 3,
        title: "Block in the core shadow",
        instruction:
          "Using your 2B pencil, shade the core shadow band first. Apply even, consistent strokes that curve with the form of the sphere. This establishes the darkest area on the sphere itself.",
        tips: [
          "Stroke direction should follow the curvature of the sphere.",
          "Build up darkness gradually with multiple layers, not heavy pressure.",
        ],
      },
      {
        stepNumber: 4,
        title: "Build the mid-tones",
        instruction:
          "Using your HB pencil, shade the mid-tone areas between the highlight and the core shadow. Gradually transition from the light area into the darker core shadow. Use overlapping strokes and multiple layers to create a smooth gradient.",
        tips: [
          "Squint to see the tonal relationships more clearly.",
          "The transition from light to dark should be completely seamless.",
        ],
      },
      {
        stepNumber: 5,
        title: "Blend and refine",
        instruction:
          "Use a blending stump or tissue to smooth the transitions between tonal zones. Blend in the direction of the sphere's curvature. After blending, use your kneaded eraser to lift out the highlight and brighten any areas that became too dark.",
        tips: [
          "Shape your kneaded eraser to a point for precise highlight lifting.",
          "Do not over-blend — some visible pencil texture adds realism.",
        ],
      },
      {
        stepNumber: 6,
        title: "Add the cast shadow",
        instruction:
          "Draw the cast shadow beneath and to the side opposite the light. It should be darkest directly beneath the sphere and fade as it spreads outward. The edge of the cast shadow is sharpest near the sphere and blurs farther away.",
        tips: [
          "Cast shadows follow the contour of the surface they fall on.",
          "Add a thin dark line of contact shadow right where the sphere meets the surface — this is the darkest point.",
        ],
      },
    ],
    tags: ["sphere", "shading", "light", "shadow", "values", "blending"],
  },
  {
    slug: "portrait-proportions",
    title: "Portrait Proportions: Mapping the Face",
    description:
      "Learn the standard proportional guidelines for the human face. Understand where the eyes, nose, mouth, and ears sit, and how to use these landmarks to draw any face accurately.",
    difficulty: "intermediate",
    category: "Portrait Features",
    estimatedMinutes: 35,
    materials: [
      "HB pencil",
      "Drawing paper (A4)",
      "Ruler",
      "Eraser",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Draw the head shape",
        instruction:
          "Draw an oval, slightly narrower at the chin than at the forehead. Make it about 20 cm tall. This is your basic head shape. Draw a light vertical centre line and a horizontal centre line dividing the oval into four quadrants.",
        tips: [
          "The head is taller than it is wide — roughly a 3:2 ratio.",
          "Keep all guidelines very light so they are easy to erase later.",
        ],
      },
      {
        stepNumber: 2,
        title: "Place the eye line",
        instruction:
          "The eyes sit on the horizontal centre line — exactly halfway down the head. Mark five equal segments along this line. The eyes occupy segments 2 and 4. The gap between the eyes (segment 3) is approximately one eye-width wide.",
        tips: [
          "The most common beginner mistake is placing the eyes too high.",
          "Each eye is roughly one-fifth of the total head width.",
        ],
      },
      {
        stepNumber: 3,
        title: "Place the nose",
        instruction:
          "The bottom of the nose sits halfway between the eye line and the chin. Draw a short horizontal mark at this point. The width of the nose is roughly equal to the distance between the inner corners of the eyes.",
        tips: [
          "The nose base aligns with the inner corners of the eyes in a front view.",
          "Draw the nose as a simple triangle shape at this stage.",
        ],
      },
      {
        stepNumber: 4,
        title: "Place the mouth",
        instruction:
          "The line of the mouth sits roughly one-third of the way between the nose and the chin. The corners of the mouth align with the centres of the eyes (the pupils in a straight-ahead gaze).",
        tips: [
          "The lower lip is usually fuller than the upper lip.",
          "The mouth line is not a straight line — it curves very slightly.",
        ],
      },
      {
        stepNumber: 5,
        title: "Place the ears",
        instruction:
          "The ears span from the eye line to the nose line. Draw them as C-shaped curves on each side of the head. The top of the ear aligns with the eyebrow, and the bottom aligns with the base of the nose.",
        tips: [
          "In a three-quarter view, the far ear appears smaller and partially hidden.",
          "Ears are roughly as long as the nose.",
        ],
      },
      {
        stepNumber: 6,
        title: "Place the hairline and refine",
        instruction:
          "The hairline typically sits about one-third of the way down from the top of the head to the eye line. Sketch in the general hair mass as a shape surrounding the head — do not draw individual hairs yet. Review all proportions by measuring with your pencil.",
        tips: [
          "The forehead is roughly one-third of the total face height.",
          "Step back from your drawing to check overall proportions.",
          "These are guidelines — every face is unique. Use them as a starting framework, then adjust to match your subject.",
        ],
      },
    ],
    tags: ["proportions", "portrait", "face", "anatomy", "measurement"],
  },
];

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return tutorials.find((t) => t.slug === slug);
}

export function getTutorialsByCategory(): Record<string, Tutorial[]> {
  const grouped: Record<string, Tutorial[]> = {};

  for (const tutorial of tutorials) {
    if (!grouped[tutorial.category]) {
      grouped[tutorial.category] = [];
    }
    grouped[tutorial.category].push(tutorial);
  }

  return grouped;
}
