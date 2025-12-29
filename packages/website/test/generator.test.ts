import { describe, it, expect } from "vitest";
import { generateCodeFromPrompt } from "../lib/generator";

describe("generator", () => {
  describe("hide/show operations", () => {
    it("should generate code to hide element", () => {
      const result = generateCodeFromPrompt("hide this element");
      expect(result).toBe('element.style.display = "none";');
    });

    it("should handle 'hidden' keyword", () => {
      const result = generateCodeFromPrompt("make it hidden");
      expect(result).toBe('element.style.display = "none";');
    });

    it("should handle 'invisible' keyword", () => {
      const result = generateCodeFromPrompt("make it invisible");
      expect(result).toBe('element.style.display = "none";');
    });

    it("should generate code to show element", () => {
      const result = generateCodeFromPrompt("show this element");
      expect(result).toBe('element.style.display = "block";');
    });

    it("should handle 'visible' keyword", () => {
      const result = generateCodeFromPrompt("make it visible");
      expect(result).toBe('element.style.display = "block";');
    });

    it("should handle 'display' keyword", () => {
      const result = generateCodeFromPrompt("display this");
      expect(result).toBe('element.style.display = "block";');
    });
  });

  describe("text operations", () => {
    it("should extract text from double quotes", () => {
      const result = generateCodeFromPrompt('change text to "Hello World"');
      expect(result).toBe('element.textContent = "Hello World";');
    });

    it("should extract text from single quotes", () => {
      const result = generateCodeFromPrompt("change text to 'Hello World'");
      expect(result).toBe('element.textContent = "Hello World";');
    });

    it("should use default text when no quotes found", () => {
      const result = generateCodeFromPrompt("change the text");
      expect(result).toBe('element.textContent = "Updated text";');
    });

    it("should handle 'content' keyword", () => {
      const result = generateCodeFromPrompt('change content to "New Content"');
      expect(result).toBe('element.textContent = "New Content";');
    });
  });

  describe("color operations", () => {
    it("should extract hex color", () => {
      const result = generateCodeFromPrompt("change color to #ff0000");
      expect(result).toBe('element.style.color = "#ff0000";');
    });

    it("should extract short hex color", () => {
      const result = generateCodeFromPrompt("change color to #f00");
      expect(result).toBe('element.style.color = "#f00";');
    });

    it("should extract named color", () => {
      const result = generateCodeFromPrompt("change color to red");
      expect(result).toBe('element.style.color = "red";');
    });

    it("should use default color when no match found", () => {
      const result = generateCodeFromPrompt("change the text color");
      expect(result).toBe('element.style.color = "#000000";');
    });

    it("should handle multiple named colors and pick first", () => {
      const result = generateCodeFromPrompt("change color from blue to red");
      expect(result).toBe('element.style.color = "blue";');
    });
  });

  describe("background color operations", () => {
    it("should extract hex background color", () => {
      const result = generateCodeFromPrompt("change background to #00ff00");
      expect(result).toBe('element.style.backgroundColor = "#00ff00";');
    });

    it("should extract named background color", () => {
      const result = generateCodeFromPrompt("change background color to blue");
      expect(result).toBe('element.style.backgroundColor = "blue";');
    });

    it("should handle 'bg color' keyword", () => {
      const result = generateCodeFromPrompt("change bg color to yellow");
      expect(result).toBe('element.style.backgroundColor = "yellow";');
    });

    it("should use default background color when no match found", () => {
      const result = generateCodeFromPrompt("change the background");
      expect(result).toBe('element.style.backgroundColor = "#ffffff";');
    });
  });

  describe("class operations", () => {
    it("should extract class name from double quotes for add", () => {
      const result = generateCodeFromPrompt('add class "active"');
      expect(result).toBe('element.classList.add("active");');
    });

    it("should extract class name from single quotes for add", () => {
      const result = generateCodeFromPrompt("add class 'highlight'");
      expect(result).toBe('element.classList.add("highlight");');
    });

    it("should extract class name without quotes for add", () => {
      const result = generateCodeFromPrompt("add class selected");
      expect(result).toBe('element.classList.add("selected");');
    });

    it("should use default class for add when no match", () => {
      const result = generateCodeFromPrompt("add class");
      expect(result).toBe('element.classList.add("active");');
    });

    it("should handle 'apply class' keyword", () => {
      const result = generateCodeFromPrompt('apply class "special"');
      expect(result).toBe('element.classList.add("special");');
    });

    it("should extract class name for remove", () => {
      const result = generateCodeFromPrompt('remove class "active"');
      expect(result).toBe('element.classList.remove("active");');
    });

    it("should extract class name for toggle", () => {
      const result = generateCodeFromPrompt('toggle class "expanded"');
      expect(result).toBe('element.classList.toggle("expanded");');
    });
  });

  describe("opacity operations", () => {
    it("should extract decimal opacity", () => {
      const result = generateCodeFromPrompt("set opacity to 0.5");
      expect(result).toBe('element.style.opacity = "0.5";');
    });

    it("should extract integer opacity 1", () => {
      const result = generateCodeFromPrompt("set opacity to 1");
      expect(result).toBe('element.style.opacity = "1";');
    });

    it("should extract integer opacity 0", () => {
      const result = generateCodeFromPrompt("set opacity to 0");
      expect(result).toBe('element.style.opacity = "0";');
    });

    it("should use default opacity when no match", () => {
      const result = generateCodeFromPrompt("change the opacity");
      expect(result).toBe('element.style.opacity = "0.5";');
    });
  });

  describe("width operations", () => {
    it("should extract width in pixels", () => {
      const result = generateCodeFromPrompt("set width to 200px");
      expect(result).toBe('element.style.width = "200px";');
    });

    it("should extract width in percent", () => {
      const result = generateCodeFromPrompt("set width to 50%");
      expect(result).toBe('element.style.width = "50%";');
    });

    it("should extract width in em", () => {
      const result = generateCodeFromPrompt("set width to 10em");
      expect(result).toBe('element.style.width = "10em";');
    });

    it("should extract width in rem", () => {
      const result = generateCodeFromPrompt("set width to 5rem");
      expect(result).toBe('element.style.width = "5rem";');
    });

    it("should default to px when no unit specified", () => {
      const result = generateCodeFromPrompt("set width to 300");
      expect(result).toBe('element.style.width = "300px";');
    });

    it("should use default width when no match", () => {
      const result = generateCodeFromPrompt("change the width");
      expect(result).toBe('element.style.width = "100px";');
    });
  });

  describe("height operations", () => {
    it("should extract height in pixels", () => {
      const result = generateCodeFromPrompt("set height to 150px");
      expect(result).toBe('element.style.height = "150px";');
    });

    it("should extract height in percent", () => {
      const result = generateCodeFromPrompt("set height to 75%");
      expect(result).toBe('element.style.height = "75%";');
    });

    it("should default to px when no unit specified", () => {
      const result = generateCodeFromPrompt("set height to 200");
      expect(result).toBe('element.style.height = "200px";');
    });

    it("should use default height when no match", () => {
      const result = generateCodeFromPrompt("change the height");
      expect(result).toBe('element.style.height = "100px";');
    });
  });

  describe("padding operations", () => {
    it("should extract padding in pixels", () => {
      const result = generateCodeFromPrompt("set padding to 20px");
      expect(result).toBe('element.style.padding = "20px";');
    });

    it("should extract padding in em", () => {
      const result = generateCodeFromPrompt("set padding to 2em");
      expect(result).toBe('element.style.padding = "2em";');
    });

    it("should default to px when no unit specified", () => {
      const result = generateCodeFromPrompt("set padding to 15");
      expect(result).toBe('element.style.padding = "15px";');
    });

    it("should use default padding when no match", () => {
      const result = generateCodeFromPrompt("add padding");
      expect(result).toBe('element.style.padding = "10px";');
    });
  });

  describe("margin operations", () => {
    it("should extract margin in pixels", () => {
      const result = generateCodeFromPrompt("set margin to 30px");
      expect(result).toBe('element.style.margin = "30px";');
    });

    it("should extract margin in percent", () => {
      const result = generateCodeFromPrompt("set margin to 5%");
      expect(result).toBe('element.style.margin = "5%";');
    });

    it("should default to px when no unit specified", () => {
      const result = generateCodeFromPrompt("set margin to 25");
      expect(result).toBe('element.style.margin = "25px";');
    });

    it("should use default margin when no match", () => {
      const result = generateCodeFromPrompt("add margin");
      expect(result).toBe('element.style.margin = "10px";');
    });
  });

  describe("border operations", () => {
    it("should extract border with all properties", () => {
      const result = generateCodeFromPrompt("add border 2px solid red");
      expect(result).toBe('element.style.border = "2px solid red";');
    });

    it("should extract border with hex color", () => {
      const result = generateCodeFromPrompt("add border 3px dashed #0000ff");
      expect(result).toBe('element.style.border = "3px dashed #0000ff";');
    });

    it("should handle dotted border style", () => {
      const result = generateCodeFromPrompt("add border 1px dotted black");
      expect(result).toBe('element.style.border = "1px dotted black";');
    });

    it("should use defaults when partial info provided", () => {
      const result = generateCodeFromPrompt("add border 5px");
      expect(result).toBe('element.style.border = "5px solid #000000";');
    });

    it("should use all defaults when no match", () => {
      const result = generateCodeFromPrompt("add border");
      expect(result).toBe('element.style.border = "1px solid #000000";');
    });
  });

  describe("fallback behavior", () => {
    it("should return fallback code for unrecognized prompt", () => {
      const result = generateCodeFromPrompt("do something weird");
      expect(result).toContain("// No matching pattern found");
      expect(result).toContain('element.style.opacity = "1";');
    });

    it("should include original prompt in fallback comment", () => {
      const prompt = "make it dance";
      const result = generateCodeFromPrompt(prompt);
      expect(result).toContain(prompt);
    });
  });

  describe("case insensitivity", () => {
    it("should handle uppercase keywords", () => {
      const result = generateCodeFromPrompt("HIDE this element");
      expect(result).toBe('element.style.display = "none";');
    });

    it("should handle mixed case keywords", () => {
      const result = generateCodeFromPrompt("Change Background to Red");
      expect(result).toBe('element.style.backgroundColor = "red";');
    });
  });
});
