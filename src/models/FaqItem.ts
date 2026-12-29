import type { FaqItemDTO } from "./types.ts";

export class FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;

  constructor(data: FaqItemDTO) {
    this.id = data.id;
    this.question = data.question;
    this.answer = data.answer;
  }

  toJsonLd(): Record<string, unknown> {
    return {
      "@type": "Question",
      name: this.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: this.answer,
      },
    };
  }

  toPlain(): FaqItemDTO {
    return {
      id: this.id,
      question: this.question,
      answer: this.answer,
    };
  }
}
