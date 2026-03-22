import { ExtractedLesson, HandoutData, GradeLevel, ThemeStyle } from '../types/station';

function generateId(): string {
  return `handout_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

const LESSON_EXTRACT_PROMPT = `You are an expert ESL curriculum analyzer for Vietnamese primary school students using the "Global Success" English textbook series.

Analyze the given lesson content and extract structured data. Return ONLY valid JSON with this exact structure:

{
  "unitTitle": "string (the unit title, e.g. 'Unit 5: Can you swim?')",
  "vocabulary": [
    {
      "word": "string",
      "meaning": "string (Vietnamese meaning)",
      "pronunciation": "string (simple phonetic for Vietnamese students, e.g. /swɪm/)",
      "difficulty": "green|yellow|red",
      "exampleSentence": "string"
    }
  ],
  "sentencePatterns": ["string (key sentence patterns, e.g. 'Can you ___? - Yes, I can. / No, I can't.')"],
  "grammarRules": [
    {
      "rule": "string (grammar rule name)",
      "formula": "string (pattern formula, e.g. 'Can + S + V? → Yes, S + can. / No, S + can't.')",
      "examples": ["string"],
      "monsterName": "string (a fun monster name related to the grammar, e.g. 'Can-Can Monster')",
      "monsterDescription": "string (brief fun description of the grammar monster)"
    }
  ],
  "dialogues": [
    {
      "speaker": "string (character name)",
      "text": "string (what they say)",
      "isBlank": false
    }
  ],
  "keyPhrases": ["string (important phrases for shadowing practice)"]
}

RULES:
- difficulty: "green" = easy/familiar words, "yellow" = moderate, "red" = challenging/new words
- Include 6-12 vocabulary words
- Include 2-4 sentence patterns
- Include 1-2 grammar rules
- Include a dialogue of 4-8 lines (make some lines blank for students to fill in by setting isBlank to true for alternating student lines)
- Include 4-8 key phrases for pronunciation practice
- Vietnamese meanings should be accurate and grade-appropriate
- Keep everything age-appropriate for Grade GRADE_LEVEL Vietnamese students
- Return ONLY the JSON, no markdown, no code fences, no explanation.`;

const IMAGE_EXTRACT_PROMPT = `You are an OCR assistant for Vietnamese English textbooks. Extract ALL text from this image of a "Global Success" English textbook page.
Return the full text exactly as it appears, preserving layout and structure.
Include any vocabulary, dialogues, grammar boxes, and exercises you can see.
Do NOT add any commentary. Return ONLY the extracted text.`;

async function callClaude(
  apiKey: string,
  system: string,
  messages: any[],
  maxTokens: number = 4096,
  model: string = 'claude-haiku-4-20250414'
): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      system,
      messages,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your key in Settings.');
    }
    throw new Error(`API error (${response.status}): ${err}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text || '';
}

export async function extractTextFromImage(
  imageBase64: string,
  apiKey: string
): Promise<string> {
  const match = imageBase64.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
  if (!match) throw new Error('Invalid image format.');

  return callClaude(apiKey, IMAGE_EXTRACT_PROMPT, [
    {
      role: 'user',
      content: [
        {
          type: 'image',
          source: { type: 'base64', media_type: match[1], data: match[2] },
        },
        { type: 'text', text: 'Extract all text from this English textbook page.' },
      ],
    },
  ], 4000, 'claude-haiku-4-20250414');
}

export async function analyzeLesson(
  text: string,
  gradeLevel: GradeLevel,
  apiKey: string
): Promise<ExtractedLesson> {
  if (!apiKey) throw new Error('Please set your Anthropic API key in Settings first.');

  const systemPrompt = LESSON_EXTRACT_PROMPT.replace('GRADE_LEVEL', gradeLevel);

  const content = await callClaude(apiKey, systemPrompt, [
    {
      role: 'user',
      content: `Analyze this Grade ${gradeLevel} English lesson content and extract structured data:\n\n${text}`,
    },
  ], 4096);

  let jsonStr = content.trim();
  if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }

  try {
    return JSON.parse(jsonStr) as ExtractedLesson;
  } catch {
    throw new Error('Failed to parse AI response. Please try again.');
  }
}

export function buildHandout(
  lesson: ExtractedLesson,
  gradeLevel: GradeLevel,
  theme: ThemeStyle
): HandoutData {
  const { vocabulary, sentencePatterns, grammarRules, dialogues, keyPhrases } = lesson;

  // Station 1: Vocabulary Explorer
  const station1 = {
    type: 'vocabulary_explorer' as const,
    title: 'Vocabulary Explorer',
    words: vocabulary,
    instruction: 'Read and learn these new words. Draw a picture for each word!',
  };

  // Station 2: Traffic Light
  const greenWords = vocabulary.filter(v => v.difficulty === 'green');
  const yellowWords = vocabulary.filter(v => v.difficulty === 'yellow');
  const redWords = vocabulary.filter(v => v.difficulty === 'red');
  const station2 = {
    type: 'traffic_light' as const,
    title: 'Traffic Light Challenge',
    greenWords,
    yellowWords,
    redWords,
    instruction: 'Sort the words by difficulty! Green = I know it, Yellow = I\'m learning, Red = It\'s new!',
  };

  // Station 3: Comic Strip
  const station3 = {
    type: 'comic_strip' as const,
    title: 'Comic Creator',
    panels: dialogues.map((d, i) => ({
      speaker: d.speaker,
      text: d.text,
      isBlank: d.isBlank || (i % 2 === 1), // alternate blanks
    })),
    instruction: 'Fill in the missing speech bubbles to complete the story!',
  };

  // Station 4: Sentence Builder
  const station4 = {
    type: 'sentence_builder' as const,
    title: 'Sentence Builder',
    patterns: sentencePatterns.map(p => {
      const words = p.replace(/[?!.]/g, '').split(/\s+/);
      const shuffled = [...words].sort(() => Math.random() - 0.5);
      return { pattern: p, scrambledWords: shuffled, answer: p };
    }),
    instruction: 'Unscramble the words to make correct sentences!',
  };

  // Station 5: Grammar Monster
  const station5 = {
    type: 'grammar_monster' as const,
    title: 'Grammar Monster Lab',
    rules: grammarRules,
    instruction: 'Meet the Grammar Monsters! Learn their rules to tame them!',
  };

  // Station 6: Shadowing Corner
  const station6 = {
    type: 'shadowing_corner' as const,
    title: 'Shadowing Corner',
    phrases: keyPhrases.map(p => ({
      text: p,
      pronunciation: p, // AI already provides this
    })),
    instruction: 'Listen and repeat! Practice saying each phrase 3 times.',
  };

  return {
    id: generateId(),
    unitTitle: lesson.unitTitle,
    gradeLevel,
    theme,
    stations: [station1, station2, station3, station4, station5, station6],
    createdAt: new Date().toISOString(),
  };
}
