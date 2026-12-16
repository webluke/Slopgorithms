export const languages = {
  csharp: "C#",
  cpp: "C++",
  java: "Java",
  kotlin: "Kotlin",
  typescript: "TypeScript",
  python: "Python",
  swift: "Swift",
  go: "Go",
  vb: "Visual Basic",
  rust: "Rust",
} as const;
export const keys = Object.keys(languages) as (keyof typeof languages)[];
