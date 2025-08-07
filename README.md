# Philolingo - A Duolingo for Philosophy 🧠

Welcome to **Philolingo**, an interactive learning platform that makes philosophy accessible and engaging through a gamified, Duolingo-style experience. Journey through thousands of years of philosophical thought, from ancient Greece to contemporary debates.

## ✨ Features

### 🎓 Comprehensive Curriculum
- **Ancient Philosophy**: Socratic Method, Plato's Forms, Aristotelian Logic, Stoicism
- **Medieval Philosophy**: Augustine, Aquinas, Islamic Philosophy
- **Modern Philosophy**: Cartesian Doubt, Empiricism vs Rationalism, Kant
- **Contemporary Philosophy**: Existentialism, Analytic Philosophy, Philosophy of Mind

### 🎮 Gamified Learning
- **XP System**: Earn experience points for completing lessons
- **Level Progression**: Advance through levels as you gain knowledge
- **Daily Streaks**: Maintain learning momentum with streak tracking
- **Achievements**: Unlock badges for various accomplishments
- **Progress Tracking**: Visual progress bars and completion statistics

### 🎯 Interactive Exercises
- **Multiple Choice**: Test your understanding of key concepts
- **Fill-in-the-Blank**: Complete famous philosophical quotes and principles
- **True/False**: Evaluate philosophical statements
- **Matching**: Connect philosophers with their ideas
- **Essay Questions**: Express your understanding in writing

### 🎨 Modern Design
- **Responsive UI**: Works beautifully on desktop and mobile
- **Smooth Animations**: Engaging transitions powered by Framer Motion
- **Intuitive Navigation**: Easy-to-follow learning path
- **Beautiful Color Scheme**: Philosophy-themed purple and blue gradients

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd philolingo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to start your philosophical journey!

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── exercises/       # Exercise type components
│   ├── Header.tsx       # Navigation header
│   ├── LessonCard.tsx   # Individual lesson display
│   ├── UnitCard.tsx     # Philosophy unit display
│   └── ProgressBar.tsx  # Progress visualization
├── contexts/            # React context providers
│   └── UserContext.tsx  # User state management
├── data/               # Static data and curriculum
│   └── curriculum.ts   # Philosophy lessons and exercises
├── pages/              # Main application pages
│   ├── HomePage.tsx    # Main learning dashboard
│   └── LessonListPage.tsx # Unit lesson overview
├── types/              # TypeScript type definitions
│   └── index.ts        # Core application types
└── App.tsx             # Main application component
```

## 🎯 Key Components

### Exercise Types
- **MultipleChoiceExercise**: Interactive multiple choice questions
- **FillBlankExercise**: Complete philosophical statements
- **TrueFalseExercise**: Evaluate philosophical claims

### Learning Interface
- **LessonInterface**: Main lesson player with exercise progression
- **ProgressBar**: Visual feedback for learning progress
- **UserContext**: Persistent user state and progress tracking

### Navigation
- **HomePage**: Main dashboard with unit overview
- **LessonListPage**: Detailed lesson listing for each unit
- **Header**: User stats, streaks, and navigation

## 🎨 Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building
- **State Management**: React Context for user progress
- **Data Persistence**: Local Storage for progress saving

## 🎪 Learning Path

1. **Start with Ancient Philosophy** - Learn the foundations
2. **Progress to Medieval** - Explore faith and reason
3. **Advance to Modern** - Discover scientific revolution impact
4. **Master Contemporary** - Engage with current debates

Each unit builds upon previous knowledge, creating a comprehensive understanding of philosophical thought through the ages.

## 🏆 Gamification Features

### XP System
- Lessons reward 50-90 XP based on difficulty
- Level up every 1000 XP
- Bonus XP for unit completion

### Streak System
- Daily learning streaks encourage consistency
- Visual streak counter in header
- Celebratory animations for milestones

### Progress Tracking
- Individual lesson completion
- Unit progress percentages
- Overall learning statistics

## 🎯 Future Enhancements

- **More Exercise Types**: Drag-and-drop, timeline ordering
- **Discussion Forums**: Community learning features
- **AI Tutor**: Personalized learning assistance
- **Mobile App**: Native iOS and Android applications
- **Advanced Analytics**: Detailed learning insights
- **Collaborative Features**: Study groups and challenges

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details on how to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📚 Educational Philosophy

Philolingo is built on the principle that philosophy should be accessible to everyone. By combining the engaging mechanics of language learning apps with deep philosophical content, we aim to:

- **Demystify Philosophy**: Make complex ideas approachable
- **Encourage Critical Thinking**: Develop analytical skills
- **Build Knowledge Progressively**: Layer concepts systematically
- **Make Learning Enjoyable**: Gamify the educational experience

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by Duolingo's innovative approach to education
- Philosophy curriculum designed by educational experts
- Built with modern web technologies for optimal user experience

---

**Ready to begin your philosophical journey?** Start with Ancient Philosophy and discover the wisdom of the ages! 🏛️✨