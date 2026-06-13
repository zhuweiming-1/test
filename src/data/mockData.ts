import { Course, Word, Achievement, Post, GrammarExercise, SpeakingExercise, ListeningExercise } from '@/types';

export const mockCourses: Course[] = [
  {
    id: 'en-a1-daily',
    language: 'en',
    title: '英语入门：日常会话',
    description: '从零开始学习英语，掌握日常基本对话',
    level: 'A1',
    category: 'daily',
    coverImage: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',
    rating: 4.8,
    studentCount: 12580,
    units: [
      {
        id: 'unit-1',
        title: '问候与介绍',
        unlocked: true,
        lessons: [
          { id: 'l1', title: '基本问候', type: 'vocabulary', duration: 10, completed: false },
          { id: 'l2', title: '自我介绍', type: 'speaking', duration: 15, completed: false },
          { id: 'l3', title: '问候对话', type: 'listening', duration: 12, completed: false },
        ]
      },
      {
        id: 'unit-2',
        title: '数字与时间',
        unlocked: false,
        lessons: [
          { id: 'l4', title: '数字1-100', type: 'vocabulary', duration: 10, completed: false },
          { id: 'l5', title: '时间表达', type: 'grammar', duration: 15, completed: false },
        ]
      }
    ]
  },
  {
    id: 'ja-a1-basic',
    language: 'ja',
    title: '日语入门：基础会话',
    description: '学习日语五十音图和基础日常会话',
    level: 'A1',
    category: 'daily',
    coverImage: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
    rating: 4.9,
    studentCount: 8920,
    units: [
      {
        id: 'unit-1',
        title: '平假名入门',
        unlocked: true,
        lessons: [
          { id: 'l1', title: 'あいうえお', type: 'vocabulary', duration: 15, completed: false },
          { id: 'l2', title: '基本问候', type: 'speaking', duration: 10, completed: false },
        ]
      }
    ]
  },
  {
    id: 'ko-a1-start',
    language: 'ko',
    title: '韩语入门：韩文字母',
    description: '学习韩文字母和基础发音规则',
    level: 'A1',
    category: 'daily',
    coverImage: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80',
    rating: 4.7,
    studentCount: 6540,
    units: [
      {
        id: 'unit-1',
        title: '韩文字母',
        unlocked: true,
        lessons: [
          { id: 'l1', title: '辅音字母', type: 'vocabulary', duration: 15, completed: false },
          { id: 'l2', title: '元音字母', type: 'vocabulary', duration: 15, completed: false },
        ]
      }
    ]
  },
  {
    id: 'en-b1-business',
    language: 'en',
    title: '商务英语',
    description: '掌握职场英语沟通技巧',
    level: 'B1',
    category: 'business',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    rating: 4.6,
    studentCount: 5430,
    units: [
      {
        id: 'unit-1',
        title: '会议英语',
        unlocked: true,
        lessons: [
          { id: 'l1', title: '会议开场', type: 'speaking', duration: 20, completed: false },
          { id: 'l2', title: '表达观点', type: 'grammar', duration: 15, completed: false },
        ]
      }
    ]
  }
];

export const mockWords: Word[] = [
  {
    id: 'w1',
    language: 'en',
    word: 'hello',
    phonetic: '/həˈloʊ/',
    meaning: '你好',
    example: 'Hello, how are you?',
    exampleTranslation: '你好，你好吗？',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  },
  {
    id: 'w2',
    language: 'en',
    word: 'goodbye',
    phonetic: '/ɡʊdˈbaɪ/',
    meaning: '再见',
    example: 'Goodbye, see you tomorrow!',
    exampleTranslation: '再见，明天见！',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  },
  {
    id: 'w3',
    language: 'en',
    word: 'thank you',
    phonetic: '/θæŋk juː/',
    meaning: '谢谢',
    example: 'Thank you for your help.',
    exampleTranslation: '谢谢你的帮助。',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  },
  {
    id: 'w4',
    language: 'ja',
    word: 'こんにちは',
    phonetic: 'konnichiwa',
    meaning: '你好',
    example: 'こんにちは、お元気ですか？',
    exampleTranslation: '你好，你好吗？',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  },
  {
    id: 'w5',
    language: 'ja',
    word: 'ありがとう',
    phonetic: 'arigatou',
    meaning: '谢谢',
    example: 'ありがとうございます。',
    exampleTranslation: '非常感谢。',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  },
  {
    id: 'w6',
    language: 'ko',
    word: '안녕하세요',
    phonetic: 'annyeonghaseyo',
    meaning: '你好',
    example: '안녕하세요, 잘 지내세요?',
    exampleTranslation: '你好，你好吗？',
    audioUrl: '',
    mastery: 'new',
    nextReviewDate: new Date().toISOString(),
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: '初学者',
    description: '完成第一节课',
    icon: '🎯',
    condition: { type: 'lessons', value: 1 },
    unlocked: false
  },
  {
    id: 'ach-2',
    title: '坚持不懈',
    description: '连续学习7天',
    icon: '🔥',
    condition: { type: 'streak', value: 7 },
    unlocked: false
  },
  {
    id: 'ach-3',
    title: '词汇达人',
    description: '学习100个单词',
    icon: '📚',
    condition: { type: 'words', value: 100 },
    unlocked: false
  },
  {
    id: 'ach-4',
    title: '学霸',
    description: '获得1000经验值',
    icon: '⭐',
    condition: { type: 'xp', value: 1000 },
    unlocked: false
  },
  {
    id: 'ach-5',
    title: '完美主义',
    description: '获得10次满分',
    icon: '💯',
    condition: { type: 'perfect', value: 10 },
    unlocked: false
  }
];

export const mockPosts: Post[] = [
  {
    id: 'p1',
    authorId: 'u1',
    authorName: '语言学习者小明',
    authorAvatar: 'https://api.dicebear.com/avatars/1.svg',
    language: 'en',
    category: '学习心得',
    title: '分享我的英语学习经验',
    content: '大家好！我学习英语已经半年了，从最初的零基础到现在能够进行简单对话。最大的心得就是要每天坚持练习，哪怕只有15分钟...',
    createdAt: '2024-01-15T10:30:00Z',
    likes: 42,
    comments: [
      {
        id: 'c1',
        authorId: 'u2',
        authorName: '英语达人',
        content: '说得太好了！坚持确实是最重要的。',
        createdAt: '2024-01-15T11:00:00Z',
        likes: 5
      }
    ]
  },
  {
    id: 'p2',
    authorId: 'u3',
    authorName: '日语爱好者',
    authorAvatar: 'https://api.dicebear.com/avatars/2.svg',
    language: 'ja',
    category: '问题求助',
    title: '日语发音有什么技巧吗？',
    content: '我刚开始学习日语，发现发音比想象中难。特别是长音和促音，总是分不清楚。大家有什么好的练习方法吗？',
    createdAt: '2024-01-14T15:20:00Z',
    likes: 28,
    comments: []
  },
  {
    id: 'p3',
    authorId: 'u4',
    authorName: '韩流粉丝',
    authorAvatar: 'https://api.dicebear.com/avatars/3.svg',
    language: 'ko',
    category: '资源分享',
    title: '推荐几部适合学韩语的韩剧',
    content: '看韩剧是学习韩语的好方法！我推荐这几部：1. 《请回答1988》- 日常对话很多 2. 《太阳的后裔》- 语速适中 3. 《鬼怪》- 词汇丰富',
    createdAt: '2024-01-13T09:15:00Z',
    likes: 56,
    comments: []
  }
];

export const mockGrammarExercises: GrammarExercise[] = [
  {
    id: 'g1',
    title: 'be动词的用法',
    explanation: 'be动词包括 am, is, are。I 用 am，you/we/they 用 are，he/she/it 用 is。',
    questions: [
      {
        id: 'q1',
        question: 'I ___ a student.',
        options: ['am', 'is', 'are', 'be'],
        correctAnswer: 0,
        explanation: 'I 后面用 am'
      },
      {
        id: 'q2',
        question: 'She ___ my friend.',
        options: ['am', 'is', 'are', 'be'],
        correctAnswer: 1,
        explanation: 'She 是第三人称单数，用 is'
      }
    ]
  }
];

export const mockSpeakingExercises: SpeakingExercise[] = [
  {
    id: 's1',
    title: '日常问候',
    sentences: [
      {
        id: 's1-1',
        text: 'Hello, how are you?',
        translation: '你好，你好吗？',
        audioUrl: ''
      },
      {
        id: 's1-2',
        text: 'I am fine, thank you.',
        translation: '我很好，谢谢。',
        audioUrl: ''
      },
      {
        id: 's1-3',
        text: 'Good morning!',
        translation: '早上好！',
        audioUrl: ''
      }
    ]
  }
];

export const mockListeningExercises: ListeningExercise[] = [
  {
    id: 'l1',
    title: '简单对话',
    audioUrl: '',
    transcript: 'A: Hello! B: Hi! A: How are you? B: I am good, thanks!',
    questions: [
      {
        id: 'lq1',
        question: '对话中有几个人？',
        options: ['1个', '2个', '3个', '4个'],
        correctAnswer: 1
      }
    ]
  }
];
