import {beforeEach, describe, expect, test} from '@jest/globals';
import {Prompt1Builder} from './prompt_1_builder';

describe('Prompt1Builder', () => {
  let builder: Prompt1Builder;
  beforeEach(() => {
    builder = new Prompt1Builder();
  });
  describe('build', () => {
    test('nothing added; the prompt should be empty', () => {
      const prompt = builder.build();
      expect(prompt.getContent()).toEqual('');
    });
  });
  describe('clone', () => {
    test('the builders should be equal, but not the same', () => {
      const originalPrompt = builder.build();
      const clone = builder.clone();
      const clonePrompt = clone.build();
      expect(clonePrompt.getContent()).toEqual(originalPrompt.getContent());
      expect(clone).not.toBe(builder);
      expect(clone.equals(builder)).toBeTruthy();
    });
  });
  describe('equals', () => {
    test('all the same; the builders should be equal', () => {
      const originalPrompt = builder.build();
      const clone = new Prompt1Builder();
      const clonePrompt = clone.build();
      expect(clonePrompt.getContent()).toEqual(originalPrompt.getContent());
      expect(clone).not.toBe(builder);
      expect(clone.equals(builder)).toBeTruthy();
    });
  });
});
