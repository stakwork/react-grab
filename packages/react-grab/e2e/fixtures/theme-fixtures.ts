import type { Theme } from "../../src/types";

export const TEST_THEME_DEFAULT: Theme = {
  enabled: true,
  hue: 0,
  selectionBox: { enabled: true },
  dragBox: { enabled: true },
  grabbedBoxes: { enabled: true },
  elementLabel: { enabled: true },
  crosshair: { enabled: true },
  toolbar: { enabled: true },
};

export const TEST_THEME_BLUE: Theme = {
  enabled: true,
  hue: 200,
  selectionBox: { enabled: true },
  dragBox: { enabled: true },
  grabbedBoxes: { enabled: true },
  elementLabel: { enabled: true },
  crosshair: { enabled: true },
  toolbar: { enabled: true },
};

export const TEST_THEME_PURPLE: Theme = {
  enabled: true,
  hue: 280,
  selectionBox: { enabled: true },
  dragBox: { enabled: true },
  grabbedBoxes: { enabled: true },
  elementLabel: { enabled: true },
  crosshair: { enabled: true },
  toolbar: { enabled: true },
};

export const TEST_THEME_GREEN: Theme = {
  enabled: true,
  hue: 140,
  selectionBox: { enabled: true },
  dragBox: { enabled: true },
  grabbedBoxes: { enabled: true },
  elementLabel: { enabled: true },
  crosshair: { enabled: true },
  toolbar: { enabled: true },
};

export const TEST_THEME_MINIMAL: Theme = {
  enabled: true,
  hue: 0,
  selectionBox: { enabled: true },
  dragBox: { enabled: false },
  grabbedBoxes: { enabled: false },
  elementLabel: { enabled: true },
  crosshair: { enabled: false },
  toolbar: { enabled: true },
};

export const TEST_THEME_DISABLED: Theme = {
  enabled: false,
  hue: 0,
  selectionBox: { enabled: false },
  dragBox: { enabled: false },
  grabbedBoxes: { enabled: false },
  elementLabel: { enabled: false },
  crosshair: { enabled: false },
  toolbar: { enabled: false },
};

export const TEST_THEME_SELECTION_ONLY: Theme = {
  enabled: true,
  hue: 180,
  selectionBox: { enabled: true },
  dragBox: { enabled: false },
  grabbedBoxes: { enabled: false },
  elementLabel: { enabled: false },
  crosshair: { enabled: false },
  toolbar: { enabled: false },
};

export const ALL_TEST_THEMES: Record<string, Theme> = {
  default: TEST_THEME_DEFAULT,
  blue: TEST_THEME_BLUE,
  purple: TEST_THEME_PURPLE,
  green: TEST_THEME_GREEN,
  minimal: TEST_THEME_MINIMAL,
  disabled: TEST_THEME_DISABLED,
  selectionOnly: TEST_THEME_SELECTION_ONLY,
};

export const createTestTheme = (overrides: Partial<Theme> = {}): Theme => {
  return {
    enabled: true,
    hue: 0,
    selectionBox: { enabled: true },
    dragBox: { enabled: true },
    grabbedBoxes: { enabled: true },
    elementLabel: { enabled: true },
    crosshair: { enabled: true },
    toolbar: { enabled: true },
    ...overrides,
  };
};
