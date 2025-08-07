import { PhilosophyUnit, Lesson, Exercise } from '../types';

const createExercises = (unitId: string, lessonIndex: number): Exercise[] => {
  const exercises: Exercise[] = [];
  
  // Ancient Philosophy exercises
  if (unitId === 'ancient') {
    if (lessonIndex === 0) { // Socratic Method
      exercises.push(
        {
          id: 'anc-1-1',
          type: 'multiple-choice',
          question: 'What is the central principle of the Socratic Method?',
          options: [
            'Teaching through direct instruction',
            'Learning through questioning and dialogue',
            'Memorizing philosophical texts',
            'Debating with opponents'
          ],
          correctAnswer: 'Learning through questioning and dialogue',
          explanation: 'The Socratic Method involves learning through systematic questioning to expose contradictions in thinking and lead to clearer understanding.'
        },
        {
          id: 'anc-1-2',
          type: 'fill-blank',
          question: 'Socrates famously claimed "I know that I know _______"',
          correctAnswer: 'nothing',
          explanation: 'This famous quote demonstrates Socratic wisdom - understanding the limits of one\'s knowledge.'
        },
        {
          id: 'anc-1-3',
          type: 'true-false',
          question: 'Socrates believed that virtue could be taught through traditional education.',
          correctAnswer: 'false',
          explanation: 'Socrates believed virtue comes from knowledge and self-examination, not traditional teaching methods.'
        }
      );
    } else if (lessonIndex === 1) { // Plato's Forms
      exercises.push(
        {
          id: 'anc-2-1',
          type: 'multiple-choice',
          question: 'According to Plato, what is the relationship between the physical world and the Forms?',
          options: [
            'They are identical',
            'The physical world is a copy of the Forms',
            'The Forms are copies of the physical world',
            'They are completely unrelated'
          ],
          correctAnswer: 'The physical world is a copy of the Forms',
          explanation: 'Plato believed the physical world is an imperfect reflection of the perfect, eternal Forms.'
        },
        {
          id: 'anc-2-2',
          type: 'matching',
          question: 'Match the concept to its description in Plato\'s Cave allegory:',
          options: ['Shadows', 'Fire', 'Outside world', 'Prisoners'],
          correctAnswer: ['Illusions we mistake for reality', 'False enlightenment', 'True reality/Forms', 'Unexamined human condition'],
          explanation: 'The Cave allegory illustrates the philosopher\'s journey from ignorance to knowledge of the Forms.'
        }
      );
    }
  }
  
  // Modern Philosophy exercises
  if (unitId === 'modern') {
    if (lessonIndex === 0) { // Cartesian Doubt
      exercises.push(
        {
          id: 'mod-1-1',
          type: 'multiple-choice',
          question: 'What did Descartes conclude he could not doubt?',
          options: [
            'The existence of God',
            'The existence of the external world',
            'That he exists as a thinking being',
            'Mathematical truths'
          ],
          correctAnswer: 'That he exists as a thinking being',
          explanation: 'Descartes realized that even if he doubted everything, he could not doubt that he was doubting - hence "I think, therefore I am."'
        },
        {
          id: 'mod-1-2',
          type: 'fill-blank',
          question: 'Descartes\' famous phrase "Cogito ergo sum" means "I _____, therefore I _____"',
          correctAnswer: 'think, am',
          explanation: 'This foundational statement establishes the certainty of one\'s existence as a thinking being.'
        }
      );
    }
  }
  
  return exercises;
};

export const philosophyUnits: PhilosophyUnit[] = [
  {
    id: 'ancient',
    name: 'Ancient Philosophy',
    description: 'Explore the foundations of Western philosophy from ancient Greece and Rome',
    era: 'Ancient',
    color: 'from-amber-400 to-orange-500',
    icon: '🏛️',
    isLocked: false,
    progress: 0,
    lessons: [
      {
        id: 'ancient-1',
        title: 'The Socratic Method',
        description: 'Learn about Socrates\' revolutionary approach to knowledge through questioning',
        unitId: 'ancient',
        exercises: createExercises('ancient', 0),
        isCompleted: false,
        xpReward: 50,
        difficulty: 'beginner'
      },
      {
        id: 'ancient-2',
        title: 'Plato\'s Theory of Forms',
        description: 'Discover Plato\'s metaphysical theory and the famous Cave allegory',
        unitId: 'ancient',
        exercises: createExercises('ancient', 1),
        isCompleted: false,
        xpReward: 75,
        difficulty: 'intermediate'
      },
      {
        id: 'ancient-3',
        title: 'Aristotelian Logic',
        description: 'Master the foundations of logical reasoning with Aristotle',
        unitId: 'ancient',
        exercises: [],
        isCompleted: false,
        xpReward: 60,
        difficulty: 'intermediate'
      },
      {
        id: 'ancient-4',
        title: 'Stoic Philosophy',
        description: 'Explore the practical wisdom of Stoic philosophers like Marcus Aurelius',
        unitId: 'ancient',
        exercises: [],
        isCompleted: false,
        xpReward: 55,
        difficulty: 'beginner'
      }
    ]
  },
  {
    id: 'medieval',
    name: 'Medieval Philosophy',
    description: 'The synthesis of philosophy and theology in the Middle Ages',
    era: 'Medieval',
    color: 'from-purple-400 to-indigo-500',
    icon: '⛪',
    isLocked: true,
    progress: 0,
    lessons: [
      {
        id: 'medieval-1',
        title: 'Augustine\'s Confessions',
        description: 'Examine the relationship between faith and reason',
        unitId: 'medieval',
        exercises: [],
        isCompleted: false,
        xpReward: 60,
        difficulty: 'intermediate'
      },
      {
        id: 'medieval-2',
        title: 'Aquinas and Natural Law',
        description: 'Understand Thomas Aquinas\' integration of Aristotelian philosophy and Christianity',
        unitId: 'medieval',
        exercises: [],
        isCompleted: false,
        xpReward: 70,
        difficulty: 'advanced'
      },
      {
        id: 'medieval-3',
        title: 'Islamic Philosophy',
        description: 'Explore the contributions of Al-Farabi, Avicenna, and Averroes',
        unitId: 'medieval',
        exercises: [],
        isCompleted: false,
        xpReward: 65,
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'modern',
    name: 'Modern Philosophy',
    description: 'The age of reason and the scientific revolution in philosophical thought',
    era: 'Modern',
    color: 'from-blue-400 to-cyan-500',
    icon: '🔬',
    isLocked: true,
    progress: 0,
    lessons: [
      {
        id: 'modern-1',
        title: 'Cartesian Doubt',
        description: 'Discover Descartes\' method of systematic doubt and the cogito',
        unitId: 'modern',
        exercises: createExercises('modern', 0),
        isCompleted: false,
        xpReward: 70,
        difficulty: 'intermediate'
      },
      {
        id: 'modern-2',
        title: 'Empiricism vs Rationalism',
        description: 'Compare the approaches of Locke, Berkeley, Hume vs Descartes, Spinoza, Leibniz',
        unitId: 'modern',
        exercises: [],
        isCompleted: false,
        xpReward: 80,
        difficulty: 'advanced'
      },
      {
        id: 'modern-3',
        title: 'Kant\'s Critical Philosophy',
        description: 'Understand Kant\'s synthesis and the limits of human knowledge',
        unitId: 'modern',
        exercises: [],
        isCompleted: false,
        xpReward: 90,
        difficulty: 'advanced'
      }
    ]
  },
  {
    id: 'contemporary',
    name: 'Contemporary Philosophy',
    description: 'Modern philosophical movements and current debates',
    era: 'Contemporary',
    color: 'from-green-400 to-teal-500',
    icon: '🌟',
    isLocked: true,
    progress: 0,
    lessons: [
      {
        id: 'contemporary-1',
        title: 'Existentialism',
        description: 'Explore freedom, authenticity, and the human condition with Sartre and Camus',
        unitId: 'contemporary',
        exercises: [],
        isCompleted: false,
        xpReward: 75,
        difficulty: 'intermediate'
      },
      {
        id: 'contemporary-2',
        title: 'Analytic Philosophy',
        description: 'Language, logic, and meaning in 20th century philosophy',
        unitId: 'contemporary',
        exercises: [],
        isCompleted: false,
        xpReward: 85,
        difficulty: 'advanced'
      },
      {
        id: 'contemporary-3',
        title: 'Philosophy of Mind',
        description: 'Consciousness, artificial intelligence, and the mind-body problem',
        unitId: 'contemporary',
        exercises: [],
        isCompleted: false,
        xpReward: 90,
        difficulty: 'advanced'
      }
    ]
  }
];