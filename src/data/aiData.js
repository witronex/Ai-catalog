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

const aiServices = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Умный чат-ассистент для текста, идей и помощи в задачах.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://chat.openai.com/',
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Мощный ИИ для диалогов, анализа текста и генерации контента.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://www.anthropic.com/claude',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Мультимодальный ИИ-ассистент для поиска знаний и генерации идей.',
    category: 'chat',
    accessType: 'freemium',
    url: 'https://gemini.google.com/',
  },
  {
    id: 'dalle',
    name: 'DALL·E',
    description: 'Создавайте изображения по текстовым описаниям (prompt).',
    category: 'images',
    accessType: 'freemium',
    url: 'https://openai.com/dall-e-3',
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'Платформа для создания изображений с акцентом на качество результата.',
    category: 'images',
    accessType: 'paid',
    url: 'https://www.midjourney.com/',
  },
  {
    id: 'runway',
    name: 'Runway',
    description: 'Генерация и редактирование видео, включая motion и эффекты.',
    category: 'video',
    accessType: 'paid',
    url: 'https://runwayml.com/',
  },
  {
    id: 'pika',
    name: 'Pika',
    description: 'Генерация видео по тексту и изображениям (prompt-based video).',
    category: 'video',
    accessType: 'paid',
    url: 'https://pika.art/',
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    description: 'Подсказки кода и автодополнение прямо в IDE.',
    category: 'code',
    accessType: 'paid',
    url: 'https://github.com/features/copilot',
  },
]

export default aiServices

