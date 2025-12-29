interface CodeTemplate {
  keywords: string[];
  generate: (prompt: string) => string;
}

const templates: CodeTemplate[] = [
  {
    keywords: ["hide", "hidden", "invisible"],
    generate: () => `element.style.display = "none";`,
  },
  {
    keywords: ["show", "visible", "display"],
    generate: () => `element.style.display = "block";`,
  },
  {
    keywords: ["background", "bg color", "background color"],
    generate: (prompt) => {
      const match = prompt.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|\b(?:red|blue|green|black|white|gray|yellow|orange|purple)\b/i);
      const color = match ? match[0].toLowerCase() : "#ffffff";
      return `element.style.backgroundColor = "${color}";`;
    },
  },
  {
    keywords: ["text color", "color"],
    generate: (prompt) => {
      const match = prompt.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|\b(?:red|blue|green|black|white|gray|yellow|orange|purple)\b/);
      const color = match ? match[0] : "#000000";
      return `element.style.color = "${color}";`;
    },
  },
  {
    keywords: ["text", "content", "change text"],
    generate: (prompt) => {
      const match = prompt.match(/["']([^"']+)["']/);
      const text = match ? match[1] : "Updated text";
      return `element.textContent = "${text}";`;
    },
  },
  {
    keywords: ["add class", "apply class"],
    generate: (prompt) => {
      const match = prompt.match(/["']([^"']+)["']|class\s+([a-zA-Z0-9_-]+)/);
      const className = match ? (match[1] || match[2]) : "active";
      return `element.classList.add("${className}");`;
    },
  },
  {
    keywords: ["remove class"],
    generate: (prompt) => {
      const match = prompt.match(/["']([^"']+)["']|class\s+([a-zA-Z0-9_-]+)/);
      const className = match ? (match[1] || match[2]) : "active";
      return `element.classList.remove("${className}");`;
    },
  },
  {
    keywords: ["toggle class"],
    generate: (prompt) => {
      const match = prompt.match(/["']([^"']+)["']|class\s+([a-zA-Z0-9_-]+)/);
      const className = match ? (match[1] || match[2]) : "active";
      return `element.classList.toggle("${className}");`;
    },
  },
  {
    keywords: ["opacity"],
    generate: (prompt) => {
      const match = prompt.match(/\b(0\.\d+|1\.0|1|0)\b/);
      const opacity = match ? match[0] : "0.5";
      return `element.style.opacity = "${opacity}";`;
    },
  },
  {
    keywords: ["width"],
    generate: (prompt) => {
      const match = prompt.match(/(\d+)(px|%|em|rem)?/);
      const width = match ? `${match[1]}${match[2] || "px"}` : "100px";
      return `element.style.width = "${width}";`;
    },
  },
  {
    keywords: ["height"],
    generate: (prompt) => {
      const match = prompt.match(/(\d+)(px|%|em|rem)?/);
      const height = match ? `${match[1]}${match[2] || "px"}` : "100px";
      return `element.style.height = "${height}";`;
    },
  },
  {
    keywords: ["padding"],
    generate: (prompt) => {
      const match = prompt.match(/(\d+)(px|%|em|rem)?/);
      const padding = match ? `${match[1]}${match[2] || "px"}` : "10px";
      return `element.style.padding = "${padding}";`;
    },
  },
  {
    keywords: ["margin"],
    generate: (prompt) => {
      const match = prompt.match(/(\d+)(px|%|em|rem)?/);
      const margin = match ? `${match[1]}${match[2] || "px"}` : "10px";
      return `element.style.margin = "${margin}";`;
    },
  },
  {
    keywords: ["border"],
    generate: (prompt) => {
      const widthMatch = prompt.match(/(\d+)px/);
      const width = widthMatch ? `${widthMatch[1]}px` : "1px";
      
      const styleMatch = prompt.match(/\b(solid|dashed|dotted)\b/i);
      const style = styleMatch ? styleMatch[1] : "solid";
      
      const colorMatch = prompt.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|\b(?:red|blue|green|black|white|gray|yellow|orange|purple)\b/i);
      const color = colorMatch ? colorMatch[0] : "#000000";
      
      return `element.style.border = "${width} ${style} ${color}";`;
    },
  },
];

export const generateCodeFromPrompt = (prompt: string): string => {
  const lowerPrompt = prompt.toLowerCase();

  for (const template of templates) {
    const hasKeyword = template.keywords.some((keyword) =>
      lowerPrompt.includes(keyword)
    );
    if (hasKeyword) {
      return template.generate(prompt);
    }
  }

  return `// No matching pattern found for: ${prompt}\nelement.style.opacity = "1";`;
};
