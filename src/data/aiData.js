export const CATEGORY_LABELS = {
  chat: 'Чат',
  images: 'Изображения',
  video: 'Видео',
  code: 'Код',
}

export const ACCESS_TYPE_LABELS = {
  free: 'Бесплатный',
  paid: 'Платный',
  freemium: 'Freemium',
}

export const CATEGORY_ORDER = ['chat', 'images', 'video', 'code']
export const ACCESS_TYPE_ORDER = ['free', 'freemium', 'paid']

// description — русский UI; descriptionEn — для переключателя EN (если нет — показывается description).
const aiServices = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Умный чат-ассистент для текста, идей и помощи в задачах.',
    descriptionEn:
      'A smart chat assistant for text, ideas, and everyday tasks.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://chat.openai.com/',
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Мощный ИИ для диалогов, анализа текста и генерации контента.',
    descriptionEn:
      'A capable AI for conversations, text analysis, and content generation.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://www.anthropic.com/claude',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Мультимодальный ИИ-ассистент для поиска знаний и генерации идей.',
    descriptionEn:
      'A multimodal AI assistant for knowledge discovery and brainstorming.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://gemini.google.com/',
  },
  {
    id: 'dalle',
    name: 'DALL·E',
    description: 'Создавайте изображения по текстовым описаниям (prompt).',
    descriptionEn: 'Create images from text prompts.',
    category: 'images',
    accessType: 'freemium',
    url: 'https://openai.com/dall-e-3',
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'Платформа для создания изображений с акцентом на качество результата.',
    descriptionEn:
      'An image generation platform focused on high-quality results.',
    category: 'images',
    accessType: 'paid',
    url: 'https://www.midjourney.com/',
  },
  {
    id: 'runway',
    name: 'Runway',
    description: 'Генерация и редактирование видео, включая motion и эффекты.',
    descriptionEn:
      'Generate and edit video, including motion graphics and effects.',
    category: 'video',
    accessType: 'paid',
    url: 'https://runwayml.com/',
  },
  {
    id: 'pika',
    name: 'Pika',
    description: 'Генерация видео по тексту и изображениям (prompt-based video).',
    descriptionEn: 'Generate video from text and images (prompt-based).',
    category: 'video',
    accessType: 'paid',
    url: 'https://pika.art/',
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    description: 'Подсказки кода и автодополнение прямо в IDE.',
    descriptionEn: 'Code suggestions and autocompletion right in your IDE.',
    category: 'code',
    accessType: 'paid',
    url: 'https://github.com/features/copilot',
  },
]

export default aiServices

