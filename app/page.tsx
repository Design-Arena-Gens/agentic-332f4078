import { PromptCard } from "./components/PromptCard";

const prompts = [
  {
    title: "Neon Rain Alley",
    scenario:
      "A lone courier pauses beneath neon signs in a rain-soaked backstreet, the city glow reflecting off puddles and slick leather.",
    prompt:
      "Ultra-realistic cyberpunk portrait of a female bike courier standing in a narrow rain-soaked alley at night, bathed in magenta and teal neon reflections, cinematic 35mm lens, shallow depth of field, raindrops frozen mid-air, volumetric mist, dynamic rim lighting, photorealistic skin texture, gritty urban atmosphere",
    keywords: ["cyberpunk", "night", "neon", "portrait", "35mm"],
  },
  {
    title: "Desert Sound Bath",
    scenario:
      "A musician performs sunrise harmonies amid otherworldly sandstone arches as warm light paints the desert landscape.",
    prompt:
      "Realistic wide-angle photograph of a desert musician playing a crystal singing bowl at sunrise among towering sandstone arches, golden hour backlighting, soft dust particles in the air, serene expression, flowing linen attire, lens flare, medium format clarity, natural color grading",
    keywords: ["sunrise", "desert", "medium format", "lens flare", "portrait"],
  },
  {
    title: "Micro Rainforest Lab",
    scenario:
      "A botanist tends to miniature rainforest terrariums under laboratory lights, humidity swirling around magnifying domes.",
    prompt:
      "Macro-style realistic photo of a scientist in a glasshouse lab misting a series of miniature rainforest terrariums, cool bioluminescent grow lights, fine water droplets suspended, reflections on laboratory glass, crisp focus on moss textures, shallow depth of field, cinematic color contrast",
    keywords: ["macro", "laboratory", "bioluminescent", "terrarium", "scientist"],
  },
];

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Creative Photography Prompts</h1>
        <p>
          Three production-ready prompts engineered for photorealistic AI generations.
          Each card highlights the scene, cinematic details, and keywords for quick reuse.
        </p>
      </section>
      <section className="prompt-grid">
        {prompts.map((prompt) => (
          <PromptCard key={prompt.title} {...prompt} />
        ))}
      </section>
      <section className="usage">
        <h2>Usage Tips</h2>
        <ul>
          <li>Pair with diffusion models that support camera, lens, and lighting parameters.</li>
          <li>Preserve the listed adjectives to maintain the intended realism and mood.</li>
          <li>Experiment with ISO and shutter speed modifiers if your model supports them.</li>
        </ul>
      </section>
    </main>
  );
}
