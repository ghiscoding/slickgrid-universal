import { Aggregators, Formatters, SlickGlobalEditorLock } from '@slickgrid-universal/common';
import { describe, expect, it } from 'vitest';

import { Slicker, VanillaForceGridBundle } from '../index.js';

describe('Vanilla Force bundle entry point', () => {
  it('exports Slicker with the Salesforce grid bundle and registers it on window', () => {
    expect(Slicker.GridBundle).toBe(VanillaForceGridBundle);
    expect(Slicker.SlickGlobalEditorLock).toBe(SlickGlobalEditorLock);
    expect(Slicker.Aggregators).toBe(Aggregators);
    expect(Slicker.Formatters).toBe(Formatters);
    expect((window as any).Slicker).toBe(Slicker);
  });
});
