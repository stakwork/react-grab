interface DomManipulationPattern {
  keywords: string[]
  generator: (prompt: string) => string
}

class VisualEditMockState {
  private static instance: VisualEditMockState | null = null
  private requestCount = 0

  private constructor() {}

  static getInstance(): VisualEditMockState {
    if (!VisualEditMockState.instance) {
      VisualEditMockState.instance = new VisualEditMockState()
    }
    return VisualEditMockState.instance
  }

  reset(): void {
    this.requestCount = 0
  }

  getRequestCount(): number {
    return this.requestCount
  }

  private patterns: DomManipulationPattern[] = [
    {
      keywords: ["change text", "update text", "set text", "text to"],
      generator: (prompt: string) => {
        const textMatch = prompt.match(/["']([^"']+)["']/)
        const newText = textMatch ? textMatch[1] : "Updated Text"
        return `element.textContent = "${newText}";`
      },
    },
    {
      keywords: ["add class", "toggle class", "apply class"],
      generator: (prompt: string) => {
        const classMatch = prompt.match(/class[:\s]+["']?([a-zA-Z0-9-_]+)["']?/)
        const className = classMatch ? classMatch[1] : "active"
        return `element.classList.add("${className}");`
      },
    },
    {
      keywords: ["remove class", "delete class"],
      generator: (prompt: string) => {
        const classMatch = prompt.match(/class[:\s]+["']?([a-zA-Z0-9-_]+)["']?/)
        const className = classMatch ? classMatch[1] : "active"
        return `element.classList.remove("${className}");`
      },
    },
    {
      keywords: ["change color", "set color", "color to", "background"],
      generator: (prompt: string) => {
        const colorMatch = prompt.match(/#[0-9a-fA-F]{3,6}|rgb\([^)]+\)|[a-z]+/)
        const color = colorMatch ? colorMatch[0] : "#3b82f6"
        if (prompt.toLowerCase().includes("background")) {
          return `element.style.backgroundColor = "${color}";`
        }
        return `element.style.color = "${color}";`
      },
    },
    {
      keywords: ["hide", "remove", "delete"],
      generator: () => `element.style.display = "none";`,
    },
    {
      keywords: ["show", "reveal", "display"],
      generator: () => `element.style.display = "block";`,
    },
    {
      keywords: ["fade", "opacity"],
      generator: (prompt: string) => {
        const opacityMatch = prompt.match(/\d+\.?\d*/)
        const opacity = opacityMatch ? opacityMatch[0] : "0.5"
        return `element.style.opacity = "${opacity}";`
      },
    },
    {
      keywords: ["animate", "transition"],
      generator: () => 
        `element.style.transition = "all 0.3s ease";\nelement.style.transform = "scale(1.05)";`,
    },
    {
      keywords: ["border"],
      generator: (prompt: string) => {
        const colorMatch = prompt.match(/#[0-9a-fA-F]{3,6}|rgb\([^)]+\)|[a-z]+/)
        const color = colorMatch ? colorMatch[0] : "#3b82f6"
        return `element.style.border = "2px solid ${color}";`
      },
    },
    {
      keywords: ["width", "height", "size"],
      generator: (prompt: string) => {
        const sizeMatch = prompt.match(/(\d+)(px|%|em|rem)?/)
        const size = sizeMatch ? `${sizeMatch[1]}${sizeMatch[2] || "px"}` : "200px"
        if (prompt.toLowerCase().includes("width")) {
          return `element.style.width = "${size}";`
        }
        if (prompt.toLowerCase().includes("height")) {
          return `element.style.height = "${size}";`
        }
        return `element.style.width = "${size}";\nelement.style.height = "${size}";`
      },
    },
  ]

  generateCode(prompt: string): string {
    this.requestCount++
    
    const normalizedPrompt = prompt.toLowerCase()
    
    for (const pattern of this.patterns) {
      const matchesKeyword = pattern.keywords.some((keyword) =>
        normalizedPrompt.includes(keyword.toLowerCase())
      )
      if (matchesKeyword) {
        return pattern.generator(prompt)
      }
    }
    
    return `element.style.outline = "2px solid #3b82f6";`
  }
}

export const visualEditMockState = VisualEditMockState.getInstance()