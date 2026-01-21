# GetViralOnX 🚀

A powerful web application that analyzes your X (Twitter) posts against the platform's algorithm to predict viral potential. Get actionable insights, banger ideas, and algorithm tips to maximize your content's reach.

## ✨ Features

### 📊 Post Analyzer
- **Algorithm-Based Scoring**: Analyzes posts using X's actual engagement weights (replies 10x, retweets 5x, likes 2x)
- **Viral Formula Check**: Validates your content against proven viral patterns:
  - 3-word hook in the first line
  - Pattern interrupt in line 2
  - Value delivery by line 4
- **Score Breakdown**: Detailed analysis across multiple categories:
  - Reply Potential (10x weight)
  - Hook & Formula adherence
  - Shareability (5x weight)
  - Dwell Time optimization
- **Actionable Improvements**: Get specific recommendations to boost your viral potential
- **Post Archetypes**: Identifies your content type (Reply Magnet, Share Trigger, Dwell Maximizer)

### 💡 Banger Ideas Generator
- Generate viral-worthy post ideas based on proven patterns
- Get inspiration for different content archetypes

### 🎯 Algorithm Tips
- Learn about X's algorithm mechanics
- Understand engagement weights and multipliers
- Discover timing strategies and best practices

### 🎨 Modern UI
- Beautiful, responsive design with animated backgrounds
- Real-time analysis feedback
- Intuitive tab-based navigation

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16.1.4 (App Router)
- **Language**: TypeScript 5
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS 4
- **Icons**: React Icons 5.5.0
- **Deployment**: Optimized for Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd getviralonx
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
getviralonx/
├── app/
│   ├── components/          # React components
│   │   ├── Analyzer.tsx     # Main post analyzer component
│   │   ├── AuraBackground.tsx
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Ideas.tsx        # Banger ideas generator
│   │   ├── ScoreBar.tsx
│   │   ├── Tips.tsx          # Algorithm tips
│   │   └── ViralMeter.tsx
│   ├── lib/
│   │   └── analyzer.ts      # Core analysis algorithm
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## 🎯 How It Works

The analyzer evaluates your post based on X's algorithm insights:

### Engagement Weights
- **Replies**: 10x weight (highest priority)
- **Retweets**: 5x weight
- **Likes**: 2x weight
- **Quotes**: 7x weight
- **Bookmarks**: 4x weight
- **Shares**: 6x weight
- **Follows**: 8x weight

### Viral Formula
1. **Hook**: First 3 words must grab attention
2. **Pattern Interrupt**: Line 2 should break expectations
3. **Value Bomb**: Deliver value by line 4
4. **Soft CTA**: Call-to-action that doesn't feel like one

### Velocity Multipliers
- First 15 minutes: 3x boost
- First hour: 2x boost
- First 4 hours: 1.5x boost

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with zero configuration

For more details, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- Algorithm insights based on analysis of viral X posts
- Built with Next.js and Tailwind CSS

---

Made with ❤️ for content creators who want to go viral on X
