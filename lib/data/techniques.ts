export type Technique = {
  slug: string;
  title: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  description: string;
  howTo: string[];
  commonMistakes: string[];
  bestFor: string[];
};

export const techniques: Technique[] = [
  {
    slug: "hatching",
    title: "Hatching",
    category: "Shading",
    difficulty: "beginner",
    description:
      "Hatching uses parallel lines drawn in one direction to build up tone. Closer lines create darker values; wider spacing creates lighter values. It is the most fundamental shading technique.",
    howTo: [
      "Hold your pencil at a consistent angle.",
      "Draw parallel lines in one direction with even spacing.",
      "To darken an area, add more lines closer together — do not press harder.",
      "Keep your strokes smooth and confident. Lift the pencil cleanly at the end of each stroke.",
      "Practise on a value scale: five boxes from light (wide spacing) to dark (tight spacing).",
    ],
    commonMistakes: [
      "Pressing too hard instead of adding more lines for darker values.",
      "Inconsistent line spacing, creating a patchy appearance.",
      "Lines that curve unintentionally — keep them straight and parallel.",
    ],
    bestFor: [
      "Quick sketching and line drawings",
      "Adding tone to pen and ink work",
      "Textured surfaces like wood and fabric",
    ],
  },
  {
    slug: "cross-hatching",
    title: "Cross-Hatching",
    category: "Shading",
    difficulty: "beginner",
    description:
      "Cross-hatching layers sets of parallel lines at different angles on top of each other. Each additional layer darkens the value. The angle between layers creates texture and depth.",
    howTo: [
      "Start with a base layer of hatching in one direction.",
      "Add a second layer of lines at a 30–90° angle over the first.",
      "For darker areas, add a third or fourth layer at different angles.",
      "Vary the density and angle of layers to control the value precisely.",
      "Keep each layer's lines parallel to each other within that layer.",
    ],
    commonMistakes: [
      "Making all layers the same angle — vary the angle for richer tones.",
      "Creating a grid pattern by always crossing at exactly 90°.",
      "Layering too aggressively, losing control of values.",
    ],
    bestFor: [
      "Building complex tonal ranges in pen or pencil",
      "Illustrations and editorial art",
      "Adding depth to form without blending",
    ],
  },
  {
    slug: "blending",
    title: "Smooth Blending",
    category: "Shading",
    difficulty: "beginner",
    description:
      "Blending creates smooth, continuous gradients by smearing graphite with a blending stump, tissue, or tortillon. It eliminates visible pencil strokes for a photorealistic finish.",
    howTo: [
      "Lay down an even layer of graphite using the side of your pencil.",
      "Use a blending stump and rub in small circular or back-and-forth motions.",
      "Blend from dark areas into light areas to push graphite gradually.",
      "Use a kneaded eraser to lift highlights after blending.",
      "Build up darker values by adding more graphite and blending again.",
    ],
    commonMistakes: [
      "Using your finger — skin oils damage the paper and create uneven spots.",
      "Over-blending, which flattens the graphite and kills texture.",
      "Starting too dark — it is easier to darken blended graphite than lighten it.",
    ],
    bestFor: [
      "Portraits and skin textures",
      "Smooth surfaces like metal and glass",
      "Atmospheric backgrounds and skies",
    ],
  },
  {
    slug: "stippling",
    title: "Stippling",
    category: "Shading",
    difficulty: "intermediate",
    description:
      "Stippling builds tone using many small dots. Denser dots create darker areas; sparser dots create lighter areas. It is time-consuming but produces distinctive texture.",
    howTo: [
      "Hold the pencil vertically and tap the tip to create individual dots.",
      "Start with a light concentration of dots for the lightest values.",
      "Gradually increase dot density for mid-tones and shadows.",
      "Keep dots random — regular patterns look mechanical.",
      "Use a sharp pencil point for consistent, clean dots.",
    ],
    commonMistakes: [
      "Dragging the pencil, creating dashes instead of dots.",
      "Creating regular grid patterns instead of random placement.",
      "Losing patience and switching to lines in dark areas.",
    ],
    bestFor: [
      "Fine art illustrations",
      "Textured surfaces like stone, sand, and rough skin",
      "Scientific and botanical illustration",
    ],
  },
  {
    slug: "contour-shading",
    title: "Contour Shading",
    category: "Shading",
    difficulty: "intermediate",
    description:
      "Contour shading uses lines that follow the three-dimensional form of the subject. The lines curve and wrap around the shape, reinforcing the sense of volume and surface direction.",
    howTo: [
      "Identify the direction of the surface you are shading.",
      "Draw lines that follow that surface's curvature.",
      "On a sphere, lines should curve around the form like latitude lines on a globe.",
      "Vary line weight: heavier in shadows, lighter on the lit side.",
      "Combine with cross-hatching for richer values.",
    ],
    commonMistakes: [
      "Using straight lines that do not follow the form.",
      "Inconsistent curvature that flattens the shape.",
      "Ignoring the direction change at edges and contour breaks.",
    ],
    bestFor: [
      "Rounded forms like faces, limbs, and fruit",
      "Emphasising three-dimensional structure",
      "Combining structure and tone in one technique",
    ],
  },
  {
    slug: "circulism",
    title: "Circulism",
    category: "Shading",
    difficulty: "intermediate",
    description:
      "Circulism uses overlapping tiny circles to build smooth, even tone. It creates a subtle texture that resembles skin pores, making it ideal for realistic portrait work.",
    howTo: [
      "Hold the pencil lightly and draw very small, overlapping circles.",
      "Move randomly — do not follow rows or patterns.",
      "Build up layers gradually for darker values.",
      "Use lighter pressure for lighter areas and add more layers for darks.",
      "Finish by lightly blending the topmost layer with a stump for extra smoothness.",
    ],
    commonMistakes: [
      "Making circles too large — they should be tiny (2–3 mm).",
      "Pressing too hard on the first layer.",
      "Creating visible circular patterns instead of random overlap.",
    ],
    bestFor: [
      "Realistic skin textures in portraits",
      "Smooth organic surfaces",
      "Building even mid-tone foundations",
    ],
  },
  {
    slug: "burnishing",
    title: "Burnishing",
    category: "Advanced Shading",
    difficulty: "advanced",
    description:
      "Burnishing uses heavy pressure with a hard pencil or colourless blender to compress graphite into the paper tooth, creating a smooth, shiny finish. It is a final-stage technique used after layering.",
    howTo: [
      "Layer your graphite values first using lighter techniques.",
      "Switch to a hard pencil (H or 2H) or a colourless blender.",
      "Apply firm, even pressure over the graphite in smooth strokes.",
      "The graphite will compress and fill the paper grain, creating a polished look.",
      "Burnished areas cannot easily be lightened — commit to your values before burnishing.",
    ],
    commonMistakes: [
      "Burnishing too early before values are properly established.",
      "Using too soft a pencil for burnishing (the graphite smears instead of polishing).",
      "Attempting to erase after burnishing — the compressed graphite resists erasure.",
    ],
    bestFor: [
      "Glass, metal, and reflective surfaces",
      "Hyperrealistic drawings",
      "Final refinement of dark areas",
    ],
  },
  {
    slug: "eraser-techniques",
    title: "Eraser as a Drawing Tool",
    category: "Tools & Materials",
    difficulty: "beginner",
    description:
      "The eraser is not just for fixing mistakes — it is a drawing tool. Use kneaded, precision, and electric erasers to lift highlights, create textures, and add detail.",
    howTo: [
      "Shape a kneaded eraser to a point and dab to lift soft highlights.",
      "Use a precision eraser (or eraser pencil) to draw sharp white lines into shaded areas — perfect for hair highlights and whiskers.",
      "Roll a kneaded eraser to lighten an area evenly without creating hard edges.",
      "Use an electric eraser for crisp, bright highlights in dark graphite.",
      "Practise erasing into a blended gradient to create clouds, reflections, and light effects.",
    ],
    commonMistakes: [
      "Rubbing vigorously with a hard eraser — this damages the paper surface.",
      "Expecting perfectly white results — erased graphite often leaves a faint tone.",
      "Neglecting to clean the eraser — dirty erasers redistribute graphite.",
    ],
    bestFor: [
      "Adding highlights to portraits (eyes, lips, nose)",
      "Creating hair texture and light strands",
      "Atmospheric effects like clouds and mist",
    ],
  },
];

export function getTechniqueBySlug(slug: string): Technique | undefined {
  return techniques.find((t) => t.slug === slug);
}

export function getTechniquesByCategory(): Record<string, Technique[]> {
  const grouped: Record<string, Technique[]> = {};

  for (const technique of techniques) {
    if (!grouped[technique.category]) {
      grouped[technique.category] = [];
    }
    grouped[technique.category].push(technique);
  }

  return grouped;
}
