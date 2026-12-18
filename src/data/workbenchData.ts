export type WorkbenchCategoryId =
  | 'all'
  | 'design'
  | 'media'
  | 'documents'
  | 'developer'
  | 'productivity';

export type WorkbenchToolId =
  | 'chromaprism'
  | 'auramesh'
  | 'motionforge'
  | 'iconmint'
  | 'rasterbridge'
  | 'pixelsqueeze'
  | 'vectortrim'
  | 'matrixmark'
  | 'datamorph'
  | 'sheetcraft'
  | 'draftflow'
  | 'scaleshift'
  | 'structlint'
  | 'deltaview'
  | 'patternprobe'
  | 'tokenlens'
  | 'cipherkey'
  | 'keystrokelab';

export interface WorkbenchCategory {
  id: WorkbenchCategoryId;
  label: string;
  description: string;
}

export interface WorkbenchToolMeta {
  id: WorkbenchToolId;
  code: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<WorkbenchCategoryId, 'all'>;
  featured?: boolean;
  badge?: string;
  iconName: string;
}

export const workbenchCategories: WorkbenchCategory[] = [
  {
    id: 'all',
    label: 'All Modules',
    description: 'Complete browser-native utility suite across design, media, data, and code.',
  },
  {
    id: 'design',
    label: 'Design & Color',
    description: 'Palettes, WCAG contrast, CSS gradients, keyframe motion, and favicons.',
  },
  {
    id: 'media',
    label: 'Image & Media',
    description: 'Format conversion, asset compression, SVG minification, and QR matrices.',
  },
  {
    id: 'documents',
    label: 'Documents & Data',
    description: 'PDF page assembly, CSV/JSON/Markdown transforms, and unit math.',
  },
  {
    id: 'developer',
    label: 'Developer & Text',
    description: 'JSON validation, side-by-side diffs, regex matching, and JWT decoding.',
  },
  {
    id: 'productivity',
    label: 'Security & Speed',
    description: 'Cryptographic password generation and live typing telemetry.',
  },
];

export const workbenchTools: WorkbenchToolMeta[] = [
  // Design & Color
  {
    id: 'chromaprism',
    code: '01',
    name: 'ChromaPrism',
    tagline: 'Harmony Engine & Token Studio',
    description:
      'Generate harmonic palettes (Analogous, Triadic, Complementary), convert HEX/RGB/HSL, audit WCAG contrast, preview on live UI, and export CSS or Tailwind tokens.',
    category: 'design',
    featured: true,
    badge: 'Flagship',
    iconName: 'Palette',
  },
  {
    id: 'auramesh',
    code: '02',
    name: 'AuraMesh',
    tagline: 'CSS Gradient Studio',
    description:
      'Compose multi-stop linear, radial, and conic gradients with live angle presets and copy-ready CSS output.',
    category: 'design',
    iconName: 'Blend',
  },
  {
    id: 'motionforge',
    code: '03',
    name: 'MotionForge',
    tagline: 'Keyframe Animation Builder',
    description:
      'Craft reusable CSS @keyframes animations with custom duration, easing curves, and live loop playback.',
    category: 'design',
    iconName: 'Sparkles',
  },
  {
    id: 'iconmint',
    code: '04',
    name: 'IconMint',
    tagline: 'Multi-Size Favicon Packager',
    description:
      'Build crisp 16×16, 32×32, 48×48, and 180×180 app icons from any uploaded image or custom monogram.',
    category: 'design',
    iconName: 'AppWindow',
  },

  // Image & Media
  {
    id: 'rasterbridge',
    code: '05',
    name: 'RasterBridge',
    tagline: 'Format & Dimension Converter',
    description:
      'Convert PNG, JPEG, and WebP locally in your browser, resize proportionally, and compare before/after file sizes.',
    category: 'media',
    iconName: 'ImageIcon',
  },
  {
    id: 'pixelsqueeze',
    code: '06',
    name: 'PixelSqueeze',
    tagline: 'Asset Compressor',
    description:
      'Optimize website images with adjustable quality and max-width controls while inspecting exact byte savings.',
    category: 'media',
    iconName: 'Minimize2',
  },
  {
    id: 'vectortrim',
    code: '07',
    name: 'VectorTrim',
    tagline: 'SVG Code Optimizer',
    description:
      'Strip comments, editor metadata, and redundant precision from SVG markup with live preview and byte savings.',
    category: 'media',
    iconName: 'Scissors',
  },
  {
    id: 'matrixmark',
    code: '08',
    name: 'MatrixMark',
    tagline: 'Themed QR Studio',
    description:
      'Turn any URL or text payload into a custom-colored QR code and download crisp PNG or SVG files.',
    category: 'media',
    iconName: 'QrCode',
  },

  // Documents & Data
  {
    id: 'datamorph',
    code: '09',
    name: 'DataMorph',
    tagline: 'CSV, JSON & Markdown Pipeline',
    description:
      'Convert CSV and JSON in either direction or compile Markdown snippets cleanly into semantic HTML.',
    category: 'documents',
    iconName: 'ArrowLeftRight',
  },
  {
    id: 'sheetcraft',
    code: '10',
    name: 'SheetCraft',
    tagline: 'PDF Combiner & Page Editor',
    description:
      'Combine multiple PDF files, reorder or remove individual pages, and download the assembled PDF.',
    category: 'documents',
    iconName: 'Files',
  },
  {
    id: 'draftflow',
    code: '11',
    name: 'DraftFlow',
    tagline: 'Split-Pane Markdown Author',
    description:
      'Author technical docs with live rendered HTML preview, word/read-time stats, and instant MD/HTML export.',
    category: 'documents',
    iconName: 'FileText',
  },
  {
    id: 'scaleshift',
    code: '12',
    name: 'ScaleShift',
    tagline: 'CSS & Everyday Unit Converter',
    description:
      'Convert CSS px/rem/em, storage bytes, length, weight, and temperature with live bidirectional precision.',
    category: 'documents',
    iconName: 'Ruler',
  },

  // Developer & Text
  {
    id: 'structlint',
    code: '13',
    name: 'StructLint',
    tagline: 'JSON Formatter & Validator',
    description:
      'Prettify, minify, sort keys, and validate JSON payloads with exact syntax diagnostics and tree metrics.',
    category: 'developer',
    iconName: 'Braces',
  },
  {
    id: 'deltaview',
    code: '14',
    name: 'DeltaView',
    tagline: 'Side-by-Side Revision Diff',
    description:
      'Compare code or text revisions line-by-line in side-by-side or unified views with addition/removal counts.',
    category: 'developer',
    iconName: 'GitCompare',
  },
  {
    id: 'patternprobe',
    code: '15',
    name: 'PatternProbe',
    tagline: 'Live Regex Debugger',
    description:
      'Validate regular expressions with g/i/m flags, live match highlighting, and capture group inspection.',
    category: 'developer',
    iconName: 'Regex',
  },
  {
    id: 'tokenlens',
    code: '16',
    name: 'TokenLens',
    tagline: 'Offline JWT Inspector',
    description:
      'Decode JSON Web Token headers and payloads locally and inspect issued-at and expiration claims.',
    category: 'developer',
    iconName: 'KeyRound',
  },

  // Security & Speed
  {
    id: 'cipherkey',
    code: '17',
    name: 'CipherKey',
    tagline: 'Cryptographic Password Vault',
    description:
      'Generate random high-entropy passwords in your browser with customizable length and character sets.',
    category: 'productivity',
    iconName: 'ShieldCheck',
  },
  {
    id: 'keystrokelab',
    code: '18',
    name: 'KeystrokeLab',
    tagline: 'WPM & Accuracy Trainer',
    description:
      'Practice with short, medium, or long passages and track live WPM speed and keystroke accuracy.',
    category: 'productivity',
    iconName: 'Keyboard',
  },
];
