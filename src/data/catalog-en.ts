import { categoryLabels, creatorLinkLabelsEn, translateTech } from '../i18n'
import type { Locale } from '../i18n'
import type { Creator, Project, Skill } from '../types'

type ProjectTranslation = {
  tagline: string
  description: string
  updated?: string
  setup?: string
  highlights: string[]
  useCases: string[]
  showcaseNotes?: Record<string, string>
}

type CreatorTranslation = {
  bio: string
  workNotes?: Record<string, string>
}

type SkillTranslation = {
  name: string
  description: string
}

const UPDATED_EN: Record<string, string> = {
  持续更新: 'Continuously updated',
  活跃更新: 'Actively updated',
  活跃开发: 'Active development',
  社区维护: 'Community maintained',
  持续增加: 'Growing library',
  持续维护: 'Maintained',
  稳定运行: 'Stable',
  活跃维护: 'Actively maintained',
  持续活跃: 'Active community',
  稳定提供: 'Available',
  高频更新: 'Frequently updated',
  持续收录: 'Growing archive',
  持续新增: 'Growing library',
  经典常青: 'Evergreen reference',
  年度更新: 'Annual releases',
  实时更新: 'Live community library',
  社区活跃: 'Active community',
}

export const projectEn: Record<string, ProjectTranslation> = {
  godot: {
    tagline: 'Free, complete, and truly yours 2D/3D game engine',
    description: 'Mature open-source 2D and 3D game engine featuring a scene tree, scripting, animation, physics, built-in editor, and cross-platform export.',
    setup: 'Download the standalone editor and start immediately',
    highlights: ['Full integrated editor experience', 'Forward+ / Mobile / Compatibility renderers', 'One-click export across desktop, web, and mobile'],
    useCases: ['Indie games', 'Tool-driven games', 'Education & prototypes'],
    showcaseNotes: {
      'Dome Keeper': 'Official Godot showcase title',
      'Cassette Beasts': 'Official Godot showcase title',
      'Godot Showcase': 'Browse more released games',
    },
  },
  bevy: {
    tagline: 'Data-driven game engine built in Rust',
    description: 'ECS-first Rust game engine targeting modern GPUs, built for teams that value performance and composable architecture.',
    highlights: ['Modular ECS architecture', 'Modern GPU rendering pipeline', 'Strongly typed Rust developer workflow'],
    useCases: ['Performance-critical games', 'Simulations', 'Technical prototypes'],
    showcaseNotes: {
      'Alien Cake Addict': 'Official Bevy example game',
      'Bevy Assets · Games': 'Community games and apps',
    },
  },
  o3de: {
    tagline: 'Open 3D engine built for large-scale worlds',
    description: 'Apache 2.0 AAA-grade 3D engine offering entity components, PBR materials, terrain, networking, and large-world production tooling.',
    setup: 'Download the SDK and Project Manager',
    highlights: ['High-fidelity real-time Atom renderer', 'Pluggable Gem module system', 'Built for large-scale production pipelines'],
    useCases: ['Open worlds', 'Simulation & training', 'High-fidelity visualization'],
    showcaseNotes: {
      'State of Matter': 'Official O3DE showcase',
      MadWorld: 'Official O3DE showcase',
      'Made with O3DE': 'Explore more commercial titles',
    },
  },
  stride: {
    tagline: 'C#-powered open-source 2D/3D engine',
    description: 'Modern .NET game engine balancing editor ergonomics, PBR rendering, and maintainable C# codebases.',
    highlights: ['Familiar .NET & C# ecosystem', 'Built-in physics and animation tools', 'Customizable rendering pipeline'],
    useCases: ['Desktop games', 'Interactive showcases', 'C# prototypes'],
    showcaseNotes: {
      'Stride Community Resources': 'Community games and projects',
    },
  },
  gdevelop: {
    tagline: 'Turn game ideas into playable builds without code',
    description: 'Open-source no-code game creation suite with visual event sheets, templates, and rapid multi-platform publishing.',
    setup: 'Download the desktop app or launch in browser',
    highlights: ['Visual event-sheet logic', 'Rich community extension ecosystem', 'Direct export to web and mobile'],
    useCases: ['Rapid prototyping', 'Teaching game dev', 'Casual & web games'],
    showcaseNotes: {
      'Stranded on a Raft': 'Official GDevelop showcase',
      'Bullet Bunny': 'Official GDevelop showcase',
      'GDevelop Games': 'Browse the full game gallery',
    },
  },
  blender: {
    tagline: 'Model, animate, and shade worlds ready for any engine',
    description: 'Complete open-source 3D creation suite covering modeling, sculpting, shading, animation, compositing, and Python automation.',
    setup: 'Install via blender.org or your package manager',
    highlights: ['Procedural Geometry Nodes', 'Full Python scripting & automation', 'Flexible glTF/FBX/USD export pipelines'],
    useCases: ['Characters & props', 'Environment art', 'Animation & cinematics'],
    showcaseNotes: {
      'Blender Open Movies': 'Open productions by Blender Studio',
    },
  },
  armory: {
    tagline: 'Open-source 3D game engine directly inside Blender',
    description: 'Integrates logic nodes, real-time rendering, and cross-platform export directly inside the Blender viewport.',
    setup: 'Clone the repository and enable the Blender add-on',
    highlights: ['Author gameplay logic inside Blender', 'Kha cross-platform backend', 'Exports to web and native targets'],
    useCases: ['Real-time showcases', 'Experimental games', 'Artist-first workflows'],
    showcaseNotes: {
      'Armory3D Showcase': 'Official demos and community works',
    },
  },
  phaser: {
    tagline: 'Fast 2D game framework for the browser',
    description: 'Battle-tested HTML5 2D framework with sprites, physics, input, audio, scenes, and smooth mobile browser support.',
    highlights: ['Instant web startup', 'Thousands of official examples & plugins', 'Easy to embed anywhere on the web'],
    useCases: ['Browser mini-games', 'Interactive stories', 'Educational games'],
    showcaseNotes: {
      'Microsoft Mahjong': 'Official Phaser showcase',
      'Vex 5': 'Official Phaser showcase',
      'Phaser Games': 'Browse 500+ featured games',
    },
  },
  playcanvas: {
    tagline: 'Shareable real-time 3D engine for the WebGPU era',
    description: 'High-performance browser 3D engine tailored for shareable interactive experiences, web games, and live product showcases.',
    highlights: ['Zero-install instant browser play', 'Modern PBR materials and lighting', 'Engine can run headless or with visual editor'],
    useCases: ['Web games', 'Interactive 3D showcases', 'Multiplayer browser worlds'],
    showcaseNotes: {
      'Venge.io': 'Official PlayCanvas showcase',
      Townstar: 'Official PlayCanvas showcase',
      'Fields of Fury': 'Official PlayCanvas showcase',
    },
  },
  luanti: {
    tagline: 'Extensible voxel world engine & multiplayer sandbox',
    description: 'Open-source Lua-scriptable voxel game platform ideal for community servers, custom sandboxes, and educational worlds.',
    setup: 'Download the client or build a dedicated server',
    highlights: ['Server-driven Lua mod ecosystem', 'Lightweight cross-platform client', 'Fully customizable worlds and rules'],
    useCases: ['Multiplayer sandboxes', 'Educational worlds', 'Procedural voxel terrain'],
    showcaseNotes: {
      'Luanti Game Library': 'Community games and worlds',
    },
  },
  kenney: {
    tagline: 'Instant CC0 visual building blocks for rapid prototypes',
    description: 'Thousands of cohesive CC0 2D, 3D, UI, and audio asset packs ready for prototyping, game jams, and indie releases.',
    setup: 'Download asset packs and drop into your engine',
    highlights: ['Zero-friction CC0 public domain license', 'Cohesive art direction across packs', 'Ideal for rapid gameplay prototyping'],
    useCases: ['Rapid prototypes', 'Game jams', 'Teaching & sample projects'],
    showcaseNotes: {
      'Kenney Asset Library': 'Used across thousands of indie games and prototypes',
    },
  },
  polyhaven: {
    tagline: 'Open warehouse of scanned PBR textures, HDRIs & 3D models',
    description: 'High-resolution CC0 HDRIs, 8K PBR materials, and real-world scanned 3D props built for natural and architectural scenes.',
    setup: 'Download directly or query the public Poly Haven API',
    highlights: ['Photogrammetry-grade scanned assets', 'Clean PBR texture sets', '100% CC0 for commercial work'],
    useCases: ['Environment art', 'Architectural visualization', 'Material calibration'],
    showcaseNotes: {
      'Poly Haven Gallery': 'Community renders and asset showcases',
    },
  },
  blenderproc: {
    tagline: 'Procedural Blender pipeline for synthetic 3D worlds',
    description: 'Python-driven Blender automation toolkit for generating randomized 3D scenes with ground-truth labels and depth maps.',
    highlights: ['Reproducible random seeds', 'Automatic segmentation & depth labels', 'Built for vision & 3D AI training'],
    useCases: ['Synthetic training data', 'Computer vision research', 'Automated scene generation'],
    showcaseNotes: {
      'BlenderProc Examples': 'Official synthetic data pipelines',
    },
  },
  colyseus: {
    tagline: 'Reliable authoritative rooms and state sync for multiplayer',
    description: 'Node.js multiplayer server framework featuring room lifecycles, delta state synchronization, matchmaking, and multi-engine SDKs.',
    highlights: ['Automatic binary delta state sync', 'Clean room lifecycle hooks', 'SDKs for Web, Unity, Godot, and Defold'],
    useCases: ['Real-time competitive games', 'Co-op rooms', 'Multiplayer sandboxes'],
    showcaseNotes: {
      'Out 4 Blood': 'Babylon.js + Colyseus multiplayer game',
    },
  },
  threejs: {
    tagline: 'Bring real-time 3D to every browser',
    description: 'Lightweight, mature JavaScript 3D library powering composable WebGL and WebGPU graphics across the web.',
    highlights: ['Compact, composable runtime core', 'Massive example gallery and loaders', 'Clean path to WebGPU & TSL shaders'],
    useCases: ['Web games', 'Interactive art & portfolios', 'Digital twins'],
    showcaseNotes: {
      'three.js Examples': 'Official real-time 3D examples',
    },
  },
  babylonjs: {
    tagline: 'Full-featured real-time 3D engine & toolchain for the web',
    description: 'End-to-end browser 3D engine combining PBR rendering, physics, animation, Inspector debugging, and first-class WebXR.',
    highlights: ['Complete PBR & post-processing stack', 'First-class WebXR support', 'Built-in Inspector and Playground'],
    useCases: ['Browser 3D games', 'WebXR experiences', 'Product configurators'],
    showcaseNotes: {
      'Minecraft Classic': 'Official Babylon.js showcase',
      'Out 4 Blood': 'Babylon.js Editor showcase',
      'Babylon.js Games': 'Browse full games list',
    },
  },
  raylib: {
    tagline: 'Simple, joyful C library for learning and making games',
    description: 'Zero-bloat C game programming library covering windows, input, audio, 2D/3D primitives, and shaders with dozens of language bindings.',
    highlights: ['Small, memorable API surface', 'Hundreds of self-contained examples', 'Great for understanding game loops from scratch'],
    useCases: ['Learning game programming', 'Game jams', 'Retro & lightweight games'],
    showcaseNotes: {
      'raylib Games': 'Community-built games',
    },
  },
  defold: {
    tagline: 'Build once, export tiny builds to every screen',
    description: 'Lua-powered open-source engine excelling at 2D and lightweight 3D games with tiny HTML5/mobile bundles.',
    setup: 'Download the Defold editor to start',
    highlights: ['Fast lightweight editor', 'Ultra-small HTML5 and mobile builds', 'Component-based game object architecture'],
    useCases: ['Mobile games', 'Instant web games', 'Indie 2D/3D titles'],
    showcaseNotes: {
      'Family Island': 'Official Defold showcase',
      'Banana Kong': 'Official Defold showcase',
      'Defold Games': 'Browse community releases',
    },
  },
  panda3d: {
    tagline: 'Proven 3D engine for Python and C++',
    description: 'Open-source real-time 3D engine for games, simulations, and education with deep Python scripting support.',
    highlights: ['First-class Python scripting workflow', 'Mature asset & scene graph pipeline', 'Proven in research and live MMOs'],
    useCases: ['Simulators', 'Academic & educational projects', 'Desktop 3D games'],
    showcaseNotes: {
      'Toontown Rewritten': 'Community MMO powered by Panda3D',
    },
  },
  'wicked-engine': {
    tagline: 'Open-source C++ engine pushing real-time visual fidelity',
    description: 'Modern C++ rendering engine focused on PBR, hardware ray tracing, GPU particles, and high-end real-time scenes.',
    setup: 'Clone repository and build with CMake',
    highlights: ['High-end real-time global lighting & ray tracing', 'GPU-driven particles and animation', 'Clean open-source renderer codebase'],
    useCases: ['High-fidelity games', 'Graphics R&D', 'Tech demos'],
    showcaseNotes: {
      'Wicked Engine Samples': 'Official rendering and gameplay samples',
    },
  },
  terrain3d: {
    tagline: 'Production-ready clipmap 3D terrain plugin for Godot',
    description: 'Open-source Godot 4 terrain system providing streaming heightmaps, texture splatting, sculpting, and large-world workflows.',
    setup: 'Install as a Godot 4 GDExtension plugin',
    highlights: ['Interactive terrain sculpting tools', 'Multi-texture blending & auto-shader', 'Scales to huge open-world maps'],
    useCases: ['Open worlds', 'Natural landscapes', 'Exploration games'],
    showcaseNotes: {
      'Terrain3D Demo': 'Playable demo included in repository',
    },
  },
  'godot-voxel': {
    tagline: 'Editable streaming voxel worlds inside Godot',
    description: 'Open-source C++ module & GDExtension adding smooth/blocky voxel terrain, LOD streaming, and procedural generation to Godot.',
    setup: 'Download GDExtension build or compile with Godot',
    highlights: ['Real-time voxel editing tools', 'Clipmap LOD & infinite terrain streaming', 'Supports multiplayer world syncing'],
    useCases: ['Voxel sandboxes', 'Mining & building games', 'Procedural worlds'],
    showcaseNotes: {
      'Voxel Tools Demos': 'Official documentation sample projects',
    },
  },
  openmw: {
    tagline: 'Open, extensible runtime for large-scale RPG worlds',
    description: 'Modern open-source engine reimplementation supporting Morrowind assets alongside modern shaders, Lua scripting, and multiplayer.',
    setup: 'Download client builds or compile from source',
    highlights: ['Built for massive open RPG worlds', 'Extensive modding & Lua API', 'Cross-platform modern renderer'],
    useCases: ['RPG prototypes', 'Modding communities', 'Narrative open worlds'],
    showcaseNotes: {
      'The Elder Scrolls III: Morrowind': 'Runs original game and large overhaul mods',
    },
  },
  comfyui: {
    tagline: 'Turn generative AI models into reproducible node graphs',
    description: 'Modular node-based generative AI interface built for repeatable image, texture, video, and concept-art production pipelines.',
    highlights: ['Visual node graph execution', 'Shareable & versionable JSON workflows', 'Massive community custom-node ecosystem'],
    useCases: ['Concept art exploration', 'Texture synthesis', 'Pre-visualization'],
    showcaseNotes: {
      'ComfyUI Examples': 'Official workflow graphs and examples',
    },
  },
  diffusers: {
    tagline: 'Plug open diffusion models directly into asset pipelines',
    description: 'Hugging Face open-source library for running and customizing image, video, and 3D diffusion pipelines in Python.',
    highlights: ['Broad open-weight model support', 'Composable Python pipelines', 'Easy headless batch automation'],
    useCases: ['Automated asset generation', 'Style transfer experiments', 'Custom AI art tools'],
    showcaseNotes: {
      'Diffusers Examples': 'Official inference & conditioning examples',
    },
  },
  makehuman: {
    tagline: 'Generate customizable parametric human characters fast',
    description: 'Open-source 3D human character generator supporting body sliders, rigs, clothing, and direct DCC/engine exports.',
    setup: 'Download installer or run from source',
    highlights: ['Parametric anatomy controls', 'Built-in poses, rigs & clothing', 'Fast base-mesh pipeline for indies'],
    useCases: ['Character prototypes', 'Anatomy studies', 'Indie NPC bases'],
    showcaseNotes: {
      'MakeHuman Community': 'Community characters, garments & plugins',
    },
  },
  blendergis: {
    tagline: 'Import real-world maps and elevation data into Blender',
    description: 'Open-source Blender add-on for pulling satellite imagery, DEM elevation terrain, and OpenStreetMap buildings directly into 3D.',
    setup: 'Install as a Blender add-on',
    highlights: ['Direct basemap & satellite tile import', 'Real-world DEM heightmap terrain', 'OpenStreetMap 3D building extrusion'],
    useCases: ['City simulations', 'Architectural context', 'Real-world terrain'],
    showcaseNotes: {
      'BlenderGIS Demos': 'Official wiki map and terrain demos',
    },
  },
  openember: {
    tagline: 'Free, open-source real-time GPU smoke & fire node simulator',
    description: 'Desktop fluid VFX app built in Rust and wgpu (an open-source EmberGen alternative). Connect emitter, force, mask, and pass nodes with live viewport updates, save .ember files, and export PNG sequences, flipbooks, GIF, MP4, EXR, or VDB volumes for Blender, Houdini, and Unreal.',
    highlights: ['Live GPU node graph with 63 presets and 11 render passes', 'Saves node graph, timeline, cameras, and viewport in .ember files', 'Exports PNG sequences, flipbooks, GIF, MP4, EXR, VDB + headless CLI'],
    useCases: ['Real-time game fire & smoke VFX', 'Flipbook sprite sheet baking', 'VDB volumes for Blender / Houdini / Unreal'],
    showcaseNotes: {
      'OpenEmber Releases & 63 Presets': 'Prebuilt desktop binaries with 63 presets and node examples',
    },
  },
  'vibe-texture-designer': {
    tagline: 'Agent-first open-source PBR texturing from mesh geometry & story',
    description: 'MIT open-source PBR texturing toolchain (Rust CLI + Python compositing + Blender bake + CC0 scans). Coding agents write short JSON recipes that place physically plausible rust, scratches, grime, and paint wear from mesh geometry, outputting headless 4K game-ready maps.',
    highlights: ['Smart 3D masks driven by edges, cavities, height, and touch areas', 'Fully headless pipeline from mesh bake to 4K PBR & turntable preview', 'Ships with agent-ready skills/ guidelines calibrated against CC0 scans'],
    useCases: ['AI-agent PBR weathering & texturing', 'Game-ready 4K prop materials', 'Automated procedural material pipelines'],
    showcaseNotes: {
      'Jerrycan / Road Barrier / Wooden Crate PBR Demos': '2K/4K weathered props calibrated against Poly Haven scans',
      'Agent Texturing Skills': 'Production texturing rules written for AI coding agents',
    },
  },
  'eteru-threejs-vfx': {
    tagline: '4,800+ procedural Three.js VFX presets tuned & exported in browser',
    description: 'Apache-2.0 open-source browser VFX studio built on Three.js and WebGL 2. Explore 4,800+ interactive presets with zero install or sign-in, tune motion, lighting, cameras, and phase timing while keeping total duration intact, save seeded JSON projects, and export live Three.js modules, shader atlases, or video.',
    setup: 'Open sunnev.github.io/Eteru-ThreeJS-VFX/ directly in browser',
    highlights: ['4,800+ deterministic procedural VFX presets with zero-install browser demo', 'Rebalance adjacent effect phases at fixed duration and save seeded JSON projects', 'Export live Three.js modules, shader sprite atlases, image sequences, or video'],
    useCases: ['Web 3D combat & spell VFX', 'Browser-based VFX preset tuning', 'Baked shader atlases for Godot / Unity / Unreal'],
    showcaseNotes: {
      'Eteru Online VFX Studio': 'Zero-install browser studio with 4,825 interactive presets',
      'Fireball vs. Hex Dome Preset': 'Live interactive preset link ready to tweak and export',
    },
  },
  threadfit: {
    tagline: 'Interactive C++ & WebAssembly real-time cloth & multilayer clothing sim',
    description: 'MIT open-source real-time cloth simulation engine compiled from C++ to WebAssembly. Try freehand cloth cutting, multilayer jackets and skirts, wind fields, and run/stop inertia directly in the browser, with built-in AGENTS.md instructions for AI coding agents to wire it into your own character models.',
    highlights: ['Real-time C++ / WebAssembly cloth solver with wind & motion inertia', 'Freehand mesh cutting and multilayer garment clipping checks', 'Ships with AGENTS.md and fitting-room demos for agent-driven integration'],
    useCases: ['Multilayer character clothing physics', 'Interactive browser cloth cutting & fitting', 'Agent-assisted cloth sim integration'],
    showcaseNotes: {
      'ThreadFit · Online Run & Wind Demo': 'Interactive browser multilayer clothing run, stop, turn & wind demo',
      'ThreadFit · Online Cloth Cutting Demo': 'Interactive browser freehand cloth cutting & mesh separation demo',
    },
  },
  handcraft: {
    tagline: '64 reusable 60fps hand animations for Blender, glTF, Unreal & AI',
    description: 'MIT-licensed collection of 64 clean 60fps hand animations ready for Blender, glTF, Unreal Engine, and AI character workflows.',
    setup: 'Preview in browser and download Blender / glTF animation packs',
    highlights: ['64 clean 60fps reusable hand gestures', 'Ready for Blender, glTF, and Unreal', 'Permissive MIT license for indie & commercial projects'],
    useCases: ['First-person hand animations', 'VR interactions', 'Character prototyping'],
    showcaseNotes: {
      'Handcraft Interactive Viewer': 'Preview all 64 60fps hand animations in browser',
    },
  },
  humanoit: {
    tagline: 'Browser 3D character, hair & cloth editor with MCP server',
    description: 'Open-source web 3D character creator with hair and cloth editing plus a local MCP server so AI agents can drive character creation.',
    highlights: ['Browser-based 3D character, hair & cloth editor', 'Built-in MCP server for AI agent workflows', 'MIT code license (3rd-party asset terms separate)'],
    useCases: ['Agent-driven character creation', 'Fast NPC customization', 'Web 3D character tooling'],
    showcaseNotes: {
      'Humanoit GitHub & MCP Guide': 'Browser editor & local companion MCP setup',
    },
  },
  skintokens: {
    tagline: 'Open-source AI model for auto rigging & skinning 3D meshes',
    description: 'MIT-licensed AI research model from VAST AI Research that automates skeleton rigging and skin weight prediction for static 3D meshes.',
    highlights: ['End-to-end automated rigging & skinning', 'MIT-licensed model weights and inference code', 'Bridges generated 3D meshes into animatable characters'],
    useCases: ['Automatic character rigging', 'Post-processing AI 3D meshes', 'Batch NPC skinning'],
    showcaseNotes: {
      'SkinTokens Model Repo': 'Open-source auto-rigging & skinning inference examples',
    },
  },
  mesh2motion: {
    tagline: 'Open-source browser auto-rigger and animation exporter',
    description: 'MIT code and CC0 animation assets combined in an accessible auto-rigging web app with standard engine export.',
    setup: 'Open mesh2motion.org and upload a 3D character mesh',
    highlights: ['Open-source auto-rigging workflow', 'Includes CC0 starter animations', 'Exports directly to mainstream game engines'],
    useCases: ['Indie character rigging', 'Fast animation prototypes', 'Zero-install rigging'],
    showcaseNotes: {
      'Mesh2Motion Web App': 'Live browser auto-rigger and animation export',
    },
  },
  accurig: {
    tagline: 'Free desktop auto-rigger with cleaner finger weights',
    description: 'Freeware desktop rigging tool by Reallusion known for accurate joint placement and noticeably cleaner finger skinning.',
    setup: 'Download the free desktop installer from ActorCore',
    highlights: ['Cleaner finger & hand deformation weights', 'Visual joint refinement workflow', 'Exports FBX / USD ready for major engines'],
    useCases: ['Humanoid character rigging', 'Mocap retargeting', 'Desktop character pipelines'],
  },
  mixamo: {
    tagline: 'Fast biped auto-rigging and real mocap animation library',
    description: 'Free browser auto-rigger paired with a massive library of real motion-captured animations for rapid character prototyping.',
    setup: 'Sign in at mixamo.com to auto-rig and download animations',
    highlights: ['Huge catalog of real mocap clips', 'Biped auto-rigging in minutes', 'Compatible with Blender, Godot, Unity & Unreal'],
    useCases: ['Character locomotion prototypes', 'Action animation placeholders', 'Fast gameplay tests'],
  },
  ambientcg: {
    tagline: 'Thousands of seamless CC0 PBR materials and HDRIs',
    description: 'Extensive public-domain PBR texture and HDRI library ready for commercial games with zero attribution required.',
    setup: 'Download from ambientcg.com or connect via public API',
    highlights: ['Thousands of seamless scanned PBR sets', '100% CC0 public domain license', 'Consistent resolution and channel packaging'],
    useCases: ['Realistic surface materials', 'Terrain splat textures', 'Environment lighting'],
    showcaseNotes: {
      'ambientCG Material Library': 'Browse thousands of CC0 PBR textures & HDRIs',
    },
  },
  'open-source-3d-assets': {
    tagline: '991+ GLB models in a JSON registry with built-in AGENTS.md',
    description: 'Curated JSON registry indexing 991+ open-source GLB 3D assets, complete with AGENTS.md instructions so AI agents pick real models instead of boxes.',
    highlights: ['991+ ready-to-load GLB models', 'Machine-readable JSON asset registry', 'Includes AGENTS.md tailored for coding agents'],
    useCases: ['AI-assisted level dressing', 'Web 3D prop libraries', 'Rapid scene population'],
    showcaseNotes: {
      'Open Source 3D Assets Registry': '991+ GLB registry and AGENTS.md',
    },
  },
  'trellis-2': {
    tagline: 'Microsoft open-source 4B image-to-3D model with PBR & GLB',
    description: 'MIT-licensed 4-billion-parameter image-to-3D model producing detailed meshes with full PBR material channels and direct GLB export.',
    highlights: ['4B-parameter geometry & texture fidelity', 'Full PBR maps with clean GLB export', 'MIT-licensed code and model weights'],
    useCases: ['Concept art to 3D props', 'Local 3D asset generation', 'Low-budget indie modeling'],
    showcaseNotes: {
      'TRELLIS.2 Official Repo': '4B image-to-3D PBR & GLB examples',
    },
  },
  tidewater: {
    tagline: 'WebGPU + WGSL FFT ocean, volumetric clouds, sky & GTAO',
    description: 'Open-source WebGPU real-time graphics reference implementing FFT ocean waves, volumetric clouds, atmospheric sky, and GTAO.',
    highlights: ['WGSL FFT physical ocean simulation', 'Real-time volumetric clouds & sky scattering', 'Built-in GTAO ambient occlusion reference'],
    useCases: ['Ocean & island worlds', 'WebGPU rendering reference', 'High-end water shaders'],
    showcaseNotes: {
      'Tidewater WebGPU Ocean': 'Live WebGPU FFT ocean, volumetric clouds & GTAO demo',
    },
  },
  clearwater: {
    tagline: 'Single-file WebGL2 FFT water with caustics & Fresnel',
    description: 'Compact, readable MIT WebGL2 FFT water shader featuring underwater caustics, refraction, and crisp Fresnel reflections.',
    highlights: ['Clean single-file implementation', 'Underwater caustics & Fresnel reflections', 'Broad browser reach on WebGL2'],
    useCases: ['Lightweight browser water', 'Shader reference for AI agents', 'Water prototypes'],
    showcaseNotes: {
      'Clearwater WebGL2 Water': 'Single-file WebGL2 FFT caustics water demo',
    },
  },
  'speedball-gi': {
    tagline: 'Real-time DDGI diffuse bounce lighting in Three.js WebGPU',
    description: 'Open-source Three.js WebGPU showcase implementing Dynamic Diffuse Global Illumination (DDGI) for live indirect light bounces.',
    highlights: ['Real-time DDGI bounce lighting in browser', 'Built on modern Three.js WebGPU', 'Clean irradiance probe reference'],
    useCases: ['Dynamic indirect lighting', 'WebGPU lighting R&D', 'Atmospheric 3D spaces'],
    showcaseNotes: {
      'Speedball GI Demo': 'Three.js WebGPU DDGI diffuse bounce lighting demo',
    },
  },
  shadertoy: {
    tagline: 'The canonical GLSL shader reference and live browser sandbox',
    description: 'Community gallery and instant GLSL playground packed with procedural materials, raymarching, water, and real-time VFX studies.',
    setup: 'Open shadertoy.com to write and iterate GLSL live',
    highlights: ['Tens of thousands of inspectable GLSL shaders', 'Zero-setup instant browser compilation', 'Cornerstone reference for procedural graphics'],
    useCases: ['Shader prototyping', 'VFX studies', 'Graphics algorithm references'],
    showcaseNotes: {
      'Shadertoy Gallery': 'Browse top community GLSL shaders',
    },
  },
  'godot-shaders': {
    tagline: 'Community 2D & 3D shader library for Godot',
    description: 'Searchable archive of community-authored Godot shaders covering stylized water, outlines, dissolve, weather, and post-processing.',
    setup: 'Copy shader code from godotshaders.com into ShaderMaterial',
    highlights: ['Covers 2D and 3D stylized effects', 'Clear per-shader license labels (CC0 / MIT / GPLv3)', 'Includes parameter notes and community tips'],
    useCases: ['Godot look development', 'Stylized materials', 'Learning Godot Shading Language'],
    showcaseNotes: {
      'Godot Shaders Catalog': 'Browse community 2D/3D Godot shaders',
    },
  },
  'embergen-vdbs': {
    tagline: 'Free CC0 volumetric VDB smoke, fire & explosion sims',
    description: 'Public-domain OpenVDB fluid simulations released by JangaFX, ready to drop into Blender, Unreal, or volumetric pipelines.',
    setup: 'Download OpenVDB sequences from JangaFX',
    highlights: ['Production-quality smoke, fire & explosion sims', '100% CC0 public domain license', 'Standard OpenVDB format for major 3D tools'],
    useCases: ['Volumetric fire & smoke renders', 'Flipbook VFX baking', 'Cutscene & trailer effects'],
  },
  effekseer: {
    tagline: 'Open-source 3D particle & VFX editor across engines',
    description: 'MIT-licensed particle authoring tool with official runtime plugins for Godot, Unity, Unreal Engine, and WebGL.',
    setup: 'Download Effekseer desktop editor and add your engine plugin',
    highlights: ['Visual timeline and curve particle editing', 'Runtimes for Godot, Unity, Unreal & Web', 'MIT license with large free effect packs'],
    useCases: ['Combat spell & hit VFX', 'Explosions & trails', '2D/3D particle systems'],
    showcaseNotes: {
      'Effekseer Sample Effects': 'Community open-source 3D particle packs',
    },
  },
  'keijiro-repos': {
    tagline: 'Massive open-source collection of VFX Graph, shaders & render experiments',
    description: 'Hundreds of concise MIT/Unlicense repositories by Keijiro Takahashi exploring Unity VFX Graph, compute shaders, point clouds, and stylized rendering.',
    setup: 'Clone individual experiment repos from github.com/keijiro',
    highlights: ['Hundreds of focused real-time rendering experiments', 'Permissive MIT / Unlicense codebases', 'Covers compute shaders, VFX Graph & generative art'],
    useCases: ['Stylized rendering research', 'Compute shader references', 'Creative visual prototypes'],
    showcaseNotes: {
      'Keijiro GitHub Repositories': 'Hundreds of open-source VFX Graph & shader repos',
    },
  },
  'threejs-playground': {
    tagline: 'WebGPU/TSL + Rapier skyscrapers, city chunks & parkour',
    description: 'Open-source Three.js WebGPU & TSL sandbox with Rapier physics demonstrating parkour character controllers and chunked city blocks.',
    highlights: ['Modern Three.js WebGPU + TSL shaders', 'Rapier physics with parkour movement', 'Chunked urban environment reference'],
    useCases: ['Browser 3D action games', 'Character physics controllers', 'Modern Three.js architecture'],
    showcaseNotes: {
      'Three.js Playground Parkour': 'WebGPU/TSL + Rapier parkour city sandbox',
    },
  },
  'tokyo-platform': {
    tagline: 'First-person 3D Tokyo station & city scene in Three.js',
    description: 'MIT code paired with CC0 assets showcasing an atmospheric first-person Tokyo train station and street scene in the browser.',
    highlights: ['Full first-person walkable 3D scene', 'MIT codebase with CC0 environment assets', 'Strong browser lighting & spatial composition reference'],
    useCases: ['First-person walking sims', 'Urban lighting studies', 'Web 3D environment benchmarks'],
    showcaseNotes: {
      'Tokyo Platform 3D Scene': 'First-person Tokyo station Three.js scene',
    },
  },
  'bruno-simon-folio-2025': {
    tagline: 'Open-source 3D driving world & vehicle physics reference',
    description: 'Bruno Simon’s MIT-licensed 2025 interactive 3D driving world, packed with crisp vehicle physics, interactive props, and web performance craft.',
    highlights: ['Tactile, responsive 3D vehicle driving feel', 'Complete interactive world architecture', 'Open-source MIT codebase for study and reference'],
    useCases: ['Vehicle physics references', 'Explorable 3D web worlds', 'Three.js performance patterns'],
    showcaseNotes: {
      'Bruno Simon 3D Driving World': 'Open-source drivable 3D world & vehicle physics ref',
    },
  },
  'godot-demo-projects': {
    tagline: 'Official Godot 2D/3D gameplay and rendering demo suite',
    description: 'Officially maintained MIT repository covering platformers, FPS, navigation, physics, multiplayer, and modern Godot rendering features.',
    highlights: ['Spans 2D, 3D, physics, networking & shaders', 'Kept in sync with current Godot releases', 'Ideal canonical reference for humans and AI agents'],
    useCases: ['Godot starter templates', 'GDScript idioms for AI agents', 'Feature verification'],
    showcaseNotes: {
      'Godot Official Demos': 'Official 2D/3D gameplay and rendering demos',
    },
  },
  'game-ui-database': {
    tagline: 'Searchable archive of menus, HUDs & UI from 1,000+ games',
    description: 'Reference library indexing real menus, HUDs, inventories, and dialogs across more than a thousand shipped games.',
    setup: 'Browse gameuidatabase.com by UI pattern, genre, or control type',
    highlights: ['Covers 1,000+ console, PC & indie titles', 'Filterable by HUD, inventory, map & settings screens', 'Sharpens UI layout and visual hierarchy instincts'],
    useCases: ['Game HUD design', 'Menu information architecture', 'UI art direction research'],
  },
  'interface-in-game': {
    tagline: 'Clean breakdowns of real game UI and UX flows',
    description: 'Curated library analyzing real game interfaces, menus, animations, and usability patterns with annotated screenshots and clips.',
    setup: 'Explore UI & UX breakdowns at interfaceingame.com',
    highlights: ['Organized by game title and interface component', 'Highlights real interaction feedback & readability', 'Great motion and layout reference'],
    useCases: ['UI motion references', 'HUD legibility design', 'Game UX reviews'],
  },
  'game-accessibility-guidelines': {
    tagline: 'Practical checklist for game accessibility essentials',
    description: 'Industry-standard free guide tiered into Basic, Intermediate, and Advanced checklists covering motor, visual, audio, and cognitive accessibility.',
    setup: 'Audit game settings against Basic / Intermediate / Advanced tiers',
    highlights: ['Clear three-tier implementation priorities', 'Covers subtitles, colorblind modes & remapping', 'Drop-in acceptance checklist for teams and agents'],
    useCases: ['Settings menu planning', 'Contrast & subtitle audits', 'Pre-launch usability checks'],
  },
  'game-icons': {
    tagline: '4,100+ customizable vector SVG game icons',
    description: 'Community-maintained archive of 4,100+ consistent SVG icons for abilities, items, weapons, and HUD indicators with live color customization.',
    setup: 'Customize at game-icons.net or clone the SVG repository',
    highlights: ['4,100+ cohesive vector game icons', 'Live foreground, background & stroke styling', 'Crisp SVG output (CC BY 3.0 with credit)'],
    useCases: ['Ability & status icons', 'Inventory placeholders', 'RPG & strategy HUDs'],
  },
  lospec: {
    tagline: 'Curated color palettes, art references & pixel art tools',
    description: 'Free community hub offering thousands of game-tested color palettes, pixel art tutorials, and lightweight browser drawing tools.',
    setup: 'Export GPL / HEX / ASE palettes from lospec.com/palette-list',
    highlights: ['Thousands of cohesive game-ready palettes', 'One-click export to Aseprite, Blender & CSS', 'Includes tutorials and a free web pixel editor'],
    useCases: ['Cohesive game color direction', 'Pixel art projects', 'Low-poly palette ramps'],
  },
  'game-programming-patterns': {
    tagline: 'Clean game code architecture book — essential reading',
    description: 'Free online classic by Robert Nystrom explaining game loops, components, state machines, event queues, and spatial partitioning.',
    setup: 'Read the full book free at gameprogrammingpatterns.com',
    highlights: ['Timeless patterns for decoupled game code', 'Clear diagrams and concise examples', 'Strong architectural baseline for AI-assisted dev'],
    useCases: ['Game architecture design', 'State machines & event buses', 'Data-oriented optimization'],
  },
  'level-design-book': {
    tagline: 'Free modern guide to 3D level design and blockouts',
    description: 'Comprehensive open handbook covering 3D spatial metrics, sightlines, greyboxing, pacing, and environmental storytelling.',
    setup: 'Read chapters online at book.leveldesignbook.com',
    highlights: ['Covers metrics, sightlines & spatial guidance', 'Practical greybox iteration workflows', 'Engine-agnostic 3D level design vocabulary'],
    useCases: ['3D level blockouts', 'Exploration flow & landmarks', 'Level design reviews'],
  },
  'red-blob-games': {
    tagline: 'Interactive guides for pathfinding, hex grids & procgen',
    description: 'Amit Patel’s beloved interactive algorithm essays covering A* pathfinding, hex grid math, visibility polygons, and procedural maps.',
    setup: 'Interact with live diagrams and pseudocode at redblobgames.com',
    highlights: ['Industry-standard hex grid & A* references', 'Live interactive visualizers in every guide', 'Clean implementation formulas and edge cases'],
    useCases: ['Strategy & tactics grids', 'Pathfinding & flow fields', 'Procedural map generation'],
  },
  'book-of-shaders': {
    tagline: 'Step-by-step interactive GLSL fragment shader guide',
    description: 'Open-source interactive book walking through shaping functions, color, noise, and patterns with live editable shader canvases.',
    setup: 'Edit GLSL directly in the browser at thebookofshaders.com',
    highlights: ['Live editable shader widgets on every page', 'Builds intuition for shaping functions & noise', 'Multilingual translations and open source code'],
    useCases: ['Learning shaders from scratch', 'Procedural pattern math', 'Stylized 2D/3D shaders'],
  },
  'inigo-quilez': {
    tagline: 'Deep dives on SDFs, raymarching & procedural 3D math',
    description: 'Graphics math archive by Shadertoy co-founder Inigo Quilez featuring exact 2D/3D SDF formulas, smooth booleans, soft shadows, and procedural geometry.',
    setup: 'Search exact formulas and shaders at iquilezles.org/articles/',
    highlights: ['Authoritative 2D/3D SDF distance function table', 'Covers smooth blending, soft shadows & terrain', 'Eliminates graphics-math guesswork for agents'],
    useCases: ['SDF procedural modeling', 'Raymarched volumetrics', 'Exact shader math reference'],
  },
  'sonniss-gdc': {
    tagline: 'Gigabytes of royalty-free studio SFX and foley',
    description: 'Annual free GDC sound effects bundles from Sonniss offering studio-recorded SFX and foley — royalty-free with no credit needed (no AI training).',
    setup: 'Download annual archive packs from sonniss.com/gameaudiogdc/',
    highlights: ['Studio-grade lossless audio libraries', 'Perpetual royalty-free commercial use, no credit', 'Covers ambience, footsteps, UI & mechanical foley'],
    useCases: ['Realistic ambient soundscapes', 'Footstep & interaction foley', 'Commercial indie audio'],
  },
  freesound: {
    tagline: 'Huge community SFX library with instant CC0 filtering',
    description: 'Massive collaborative sound archive supporting license filtering (CC0 / CC-BY), duration search, and an open developer API.',
    setup: 'Search freesound.org and filter by Creative Commons 0',
    highlights: ['Vast library of recorded and synthesized SFX', 'CC0 filter for zero-attribution commercial use', 'Public API for tool and workflow integration'],
    useCases: ['Filling niche sound effects', 'Ambient beds & foley', 'Rapid audio prototyping'],
  },
  opengameart: {
    tagline: 'Free game music, seamless loops, SFX & open 2D/3D art',
    description: 'Long-running open-source game asset community offering CC0 and CC-BY music loops, sound effects, sprites, and textures.',
    setup: 'Filter by CC0 at opengameart.org for zero-credit music & assets',
    highlights: ['Rich archive of seamless BGM loops', 'Clear license filtering per asset', 'Spans audio, sprites, tilesets & low-poly models'],
    useCases: ['Indie game soundtracks', 'Game jam assets', 'Retro prototypes'],
  },
  chiptone: {
    tagline: 'Browser SFX synthesizer with CC0 output for UI & retro games',
    description: 'Free web-based sound generator by SFB Games for crafting crisp UI clicks, jumps, pickups, and retro SFX in seconds with CC0 output.',
    setup: 'Open sfbgames.itch.io/chiptone and export WAV directly',
    highlights: ['Zero-install browser sound synthesis', 'Generated SFX are CC0 for any project', 'Ideal for snappy UI feedback and prototypes'],
    useCases: ['UI interaction sounds', 'Retro & indie prototypes', 'Instant game jam audio'],
  },
  tiled: {
    tagline: 'Classic open-source 2D tile map & object layer editor',
    description: 'Battle-tested 2D level editor supporting orthogonal, isometric, and hex maps with terrain auto-tiling (exported maps are yours).',
    setup: 'Download from mapeditor.org and export TMX / JSON maps',
    highlights: ['Orthogonal, isometric & hexagonal grids', 'Native or plugin support across nearly all 2D engines', 'Exported maps are free from GPL restrictions'],
    useCases: ['RPG & top-down maps', '2D platformer levels', 'Data-driven tile worlds'],
    showcaseNotes: {
      'Tiled Official Showcase': 'Widely adopted 2D map pipeline across indie titles',
    },
  },
  ldtk: {
    tagline: 'Modern lightweight 2D level editor with effortless auto-tiling',
    description: 'MIT open-source 2D level editor created by the Dead Cells lead developer, featuring fast rule-based auto-tiling and clean JSON output.',
    setup: 'Download from ldtk.io and export .ldtk JSON files',
    highlights: ['Lightning-fast auto-tiling & multi-world canvas', 'Clean JSON format easy to parse in any engine', 'MIT license with strong engine plugin support'],
    useCases: ['Metroidvania world maps', '2D action platformers', 'Pixel-art indie games'],
    showcaseNotes: {
      'LDtk Sample Maps': 'Official auto-tiling and multi-world sample projects',
    },
  },
  trenchbroom: {
    tagline: 'Fast open-source 3D brush level editor ideal for greyboxing',
    description: 'Modern Quake-heritage 3D brush editor celebrated for rapid spatial blockouts and seamless Godot integration via FuncGodot.',
    setup: 'Download from trenchbroom.github.io and export to Godot / OBJ',
    highlights: ['Ultra-fast CSG brush greyboxing speed', 'Intuitive texture alignment & entity editing', 'Top choice for boomer shooters & stylized 3D levels'],
    useCases: ['3D level greyboxing', 'Retro & stylized FPS maps', 'Architectural blockouts'],
    showcaseNotes: {
      'TrenchBroom Documentation & Showcase': '3D brush greyboxing & Godot workflows',
    },
  },
  blockbench: {
    tagline: 'Open-source low-poly 3D modeler & animator with glTF export',
    description: 'Approachable low-poly 3D modeling, pixel texturing, and keyframe animation suite running natively or in the browser.',
    setup: 'Launch web.blockbench.net or desktop app and export glTF',
    highlights: ['Low-friction low-poly & cuboid modeling', 'Built-in UV painting and skeletal animation', 'Runs in browser with rich plugin ecosystem'],
    useCases: ['Low-poly characters & props', 'Fast 3D prototypes', 'Stylized indie art'],
    showcaseNotes: {
      'Blockbench Web App': 'Try low-poly modeling and animation in browser',
    },
  },
  'material-maker': {
    tagline: 'Node-based open-source PBR material & 3D painting tool',
    description: 'MIT-licensed procedural material creator built on Godot (open-source Substance Designer alternative) with node graphs and 3D mesh painting.',
    setup: 'Download from materialmaker.org and export to Godot / Unity / Unreal',
    highlights: ['Fully open-source node-based PBR authoring', 'Community material library & 3D mesh painting', 'Exports textures or native engine materials'],
    useCases: ['Procedural PBR surfaces', 'Stylized custom textures', 'Open alternative to paid material suites'],
    showcaseNotes: {
      'Material Maker Community Library': 'Community procedural PBR material library',
    },
  },
  'gltf-transform': {
    tagline: 'CLI & TypeScript SDK to compress and optimize GLB/glTF assets',
    description: 'MIT-licensed glTF 2.0 optimization toolkit supporting Meshopt/Draco geometry compression, KTX2/WebP textures, deduplication, and automated pipelines.',
    highlights: ['Shrinks Web 3D asset sizes in one command', 'Supports Meshopt, Draco, WebP & KTX2', 'Scriptable TypeScript SDK for build pipelines'],
    useCases: ['Web 3D asset optimization', 'CI asset validation', 'Cleaning AI-generated GLBs'],
    showcaseNotes: {
      'glTF-Transform Docs & Recipes': 'GLB compression, merging & texture recipes',
    },
  },
  renderdoc: {
    tagline: 'The go-to open-source GPU frame, draw-call & shader debugger',
    description: 'MIT-licensed standalone graphics debugger inspecting Vulkan, D3D12, and OpenGL draw calls, pipeline state, textures, and step-by-step shaders.',
    setup: 'Install from renderdoc.org and capture a frame from your build',
    highlights: ['Inspect every draw call, buffer & render target', 'Step-through shader debugging & pixel history', 'Essential for fixing black screens and GPU bottlenecks'],
    useCases: ['Rendering bug diagnosis', 'Draw-call profiling', 'Shader input/output verification'],
    showcaseNotes: {
      'RenderDoc Quick Start': 'GPU frame capture & shader inspection workflow',
    },
  },
  'claude-game-pipeline': {
    tagline: 'Concept art → Blender Python 3D asset → Godot 4 pipeline',
    description: 'MIT open-source AI game asset pipeline connecting concept generation, scripted Blender Python modeling, and Godot 4 scene assembly.',
    highlights: ['End-to-end flow from concept art to Godot 4', 'Controllable 3D modeling via Blender Python scripts', 'MIT codebase easy to customize per project'],
    useCases: ['AI-assisted indie dev', 'Scripted Blender asset pipelines', 'Rapid Godot 4 scenes'],
    showcaseNotes: {
      'Claude Game Pipeline Workflow': 'Open pipeline from concept to Blender Python to Godot 4',
    },
  },
  'awesome-3d-skills': {
    tagline: 'Directory of 240+ 3D MCP servers & agent skills for 3D engines',
    description: 'Open-source directory indexing 240+ MCP servers and agent skills enabling Claude Code, Codex, and other agents to drive 3D engines and DCC tools.',
    setup: 'Browse github.com/zhuyansen/awesome-3d-skills by engine',
    highlights: ['240+ curated 3D MCP servers & agent skills', 'Covers Blender, Godot, Unity, Unreal & Three.js', 'Equips coding agents with real 3D tool control'],
    useCases: ['Connecting agents to 3D tools', 'Discovering engine MCP servers', 'Automated 3D workflows'],
    showcaseNotes: {
      'Awesome 3D Skills Index': 'Directory of 240+ 3D MCP servers & agent skills',
    },
  },
}

export const creatorEn: Record<string, CreatorTranslation> = {
  'godot-foundation': {
    bio: 'Non-profit supporting Godot Engine and its open, community-driven game development ecosystem.',
  },
  'bevy-team': {
    bio: 'Open-source contributors building a refreshingly simple, data-driven Rust game engine on ECS and modern GPUs.',
  },
  'blender-foundation': {
    bio: 'Maintains Blender and open-movie productions bridging modeling, animation, rendering, and game asset creation.',
  },
  'gdevelop-team': {
    bio: 'Lowers the barrier to making games with visual event sheets, templates, and rapid cross-platform export.',
  },
  kenney: {
    bio: 'Independent creator maintaining thousands of public-domain CC0 game assets and prototyping tools.',
  },
  'playcanvas-team': {
    bio: 'Brings high-performance real-time 3D, collaborative editing, and instant browser delivery to web creators.',
  },
  'threejs-team': {
    bio: 'Maintains the foundational browser 3D graphics library and example ecosystem powering WebGL and WebGPU.',
  },
  'comfyui-team': {
    bio: 'Builds reproducible node-based generative AI workflows connecting models, control steps, and asset production.',
  },
  'vini-cortez': {
    bio: 'Game texture and material artist with 10+ years of production experience, creator of agent-first PBR tool VibeTextureDesigner.',
    workNotes: {
      VibeTextureDesigner: 'Agent-first open-source PBR texturing toolchain & skills',
    },
  },
  offsyntax: {
    bio: 'Software engineer turned indie game dev building Lumhop; curator of a verified open-source game dev resource list and progressive-disclosure AI agent workflow.',
    workNotes: {
      'Free & Open-Source Game Dev Resources': '45 verified free/open-source resources + RESOURCE_INDEX.md AI agent guide',
      Lumhop: 'Indie game currently in development',
    },
  },
  keijiro: {
    bio: 'Graphics creator publishing hundreds of open-source real-time rendering, VFX Graph, point cloud, and compute shader experiments.',
  },
  norio: {
    bio: 'Open-source graphics developer focused on Three.js WebGPU global illumination (DDGI) and atmospheric first-person city scenes.',
  },
  'bruno-simon': {
    bio: 'WebGL / Three.js creator and educator who open-sourced his drivable 3D interactive world Folio 2025.',
  },
  'inigo-quilez': {
    bio: 'Shadertoy co-founder and author of the most widely referenced SDF, raymarching, and procedural 3D graphics articles.',
  },
}

export const skillEn: Record<string, SkillTranslation> = {
  'web-3d': {
    name: 'Web 3D Prototyping',
    description: 'Build shareable, zero-install real-time 3D worlds directly in the browser.',
  },
  'procedural-worlds': {
    name: 'Procedural Worlds',
    description: 'Generate explorable worlds using terrain clipmaps, voxel engines, and procedural rules.',
  },
  'asset-pipeline': {
    name: 'Game Asset Pipeline',
    description: 'Move reliably from modeling and PBR texturing to clean, engine-ready exports.',
  },
  multiplayer: {
    name: 'Multiplayer Rooms',
    description: 'Set up authoritative rooms, state synchronization, and deployable multiplayer servers.',
  },
  'ai-assets': {
    name: 'AI Asset Workflows',
    description: 'Integrate open diffusion models, node workflows, and agent-first texturing into game art.',
  },
  'no-code': {
    name: 'No-Code Prototyping',
    description: 'Turn gameplay concepts into playable prototypes quickly with visual event systems.',
  },
  'agent-resource-index': {
    name: 'Progressive AI Resource Index (RESOURCE_INDEX)',
    description:
      'Have your AI agent scan local assets, ref repos, and docs once into a 1-page RESOURCE_INDEX.md mapping tasks to paths, with a CLAUDE.md / AGENTS.md rule treating it as a baseline—not a cage—reading only 1–3 relevant files per task.',
  },
  'characters-rigging': {
    name: 'Characters, Rigging & Animation',
    description: 'Combine auto-riggers, 60fps hand libraries, and AI skinning models to animate 3D meshes fast.',
  },
  'shaders-vfx': {
    name: 'Shaders, Water Lighting & VFX',
    description: 'Replace flat agent guesswork with real WebGPU oceans, DDGI lighting, fluid fire sims, and SDF math.',
  },
  'level-greyboxing': {
    name: 'Level Design & Greyboxing',
    description: 'Pair dedicated 2D/3D level editors, blockout guides, and pathfinding math to craft playable spaces.',
  },
  'game-audio-ui': {
    name: 'Audio, HUD & Visual Taste',
    description: 'Elevate presentation with real game UI archives, accessibility checklists, color palettes, and royalty-free foley.',
  },
}

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === 'zh') return project
  const tr = projectEn[project.id]
  return {
    ...project,
    categoryLabel: categoryLabels.en[project.category],
    tagline: tr?.tagline ?? project.tagline,
    description: tr?.description ?? project.description,
    updated: UPDATED_EN[project.updated] ?? project.updated,
    setup: tr?.setup ?? project.setup,
    highlights: tr?.highlights ?? project.highlights,
    useCases: tr?.useCases ?? project.useCases,
    technologies: project.technologies.map((item) => translateTech(item, 'en')),
    showcases: project.showcases?.map((showcase) => ({
      ...showcase,
      note: tr?.showcaseNotes?.[showcase.name] ?? showcase.note,
    })),
  }
}

export function localizeCreator(creator: Creator, locale: Locale): Creator {
  if (locale === 'zh') return creator
  const tr = creatorEn[creator.id]
  return {
    ...creator,
    bio: tr?.bio ?? creator.bio,
    links: creator.links.map((link) => ({
      ...link,
      label: creatorLinkLabelsEn[link.label] ?? link.label,
    })),
    works: creator.works.map((work) => ({
      ...work,
      note: tr?.workNotes?.[work.name] ?? work.note,
    })),
  }
}

export function localizeSkill(skill: Skill, locale: Locale): Skill {
  if (locale === 'zh') return skill
  const tr = skillEn[skill.id]
  return {
    ...skill,
    name: tr?.name ?? skill.name,
    description: tr?.description ?? skill.description,
  }
}
