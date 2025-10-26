import {ArrayPrompt, Prompt} from 'prompt-creator/prompts';

export class Prompt1Builder {
  build(): Prompt {
    const prompt = new ArrayPrompt();
    return prompt;
  }

  clone(): Prompt1Builder {
    const builder = new Prompt1Builder();
    return builder;
  }

  equals(other: unknown): boolean {
    if (this === other) {
      return true;
    }
    const isNullOrUndefined = other === null || other === undefined;
    const isSubType = other instanceof Prompt1Builder;
    if (isNullOrUndefined || !isSubType) {
      return false;
    }
    const isEqual = true;
    return isEqual;
  }
}
