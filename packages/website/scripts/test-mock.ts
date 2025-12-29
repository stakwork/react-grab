interface TestCase {
  name: string;
  prompt: string;
  expectedPattern: string | RegExp;
}

const testCases: TestCase[] = [
  {
    name: "Hide element",
    prompt: "hide this element",
    expectedPattern: /display.*none/i,
  },
  {
    name: "Show element",
    prompt: "show this element",
    expectedPattern: /display.*block/i,
  },
  {
    name: "Change text",
    prompt: 'change text to "Hello World"',
    expectedPattern: /textContent.*Hello World/i,
  },
  {
    name: "Change color",
    prompt: "change color to red",
    expectedPattern: /style\.color.*red/i,
  },
  {
    name: "Add class",
    prompt: 'add class "active"',
    expectedPattern: /classList\.add.*active/i,
  },
  {
    name: "Remove class",
    prompt: 'remove class "active"',
    expectedPattern: /classList\.remove.*active/i,
  },
  {
    name: "Toggle class",
    prompt: 'toggle class "active"',
    expectedPattern: /classList\.toggle.*active/i,
  },
  {
    name: "Change opacity",
    prompt: "change opacity to 0.5",
    expectedPattern: /opacity.*0\.5/i,
  },
];

const runTest = async (testCase: TestCase): Promise<boolean> => {
  try {
    const response = await fetch("http://localhost:3000/api/mock/cerebras", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: testCase.prompt }],
      }),
    });

    if (!response.ok) {
      console.error(`❌ ${testCase.name}: HTTP ${response.status}`);
      return false;
    }

    const code = await response.text();
    const pattern =
      typeof testCase.expectedPattern === "string"
        ? new RegExp(testCase.expectedPattern, "i")
        : testCase.expectedPattern;

    if (pattern.test(code)) {
      console.log(`✅ ${testCase.name}`);
      return true;
    } else {
      console.error(`❌ ${testCase.name}: Pattern not found in response`);
      console.error(`   Expected: ${testCase.expectedPattern}`);
      console.error(`   Got: ${code}`);
      return false;
    }
  } catch (error) {
    console.error(
      `❌ ${testCase.name}: ${error instanceof Error ? error.message : "Unknown error"}`
    );
    return false;
  }
};

const runTests = async () => {
  console.log("Starting mock endpoint tests...\n");

  const results = await Promise.all(testCases.map(runTest));
  const passed = results.filter(Boolean).length;
  const total = testCases.length;

  console.log(`\nResults: ${passed}/${total} tests passed`);

  if (passed !== total) {
    process.exit(1);
  }
};

runTests();
