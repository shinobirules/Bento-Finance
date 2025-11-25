# 🏦 Bento Finance Dashboard

A modern, responsive finance dashboard built with React, TypeScript, and Tailwind CSS featuring a beautiful bento box layout design.

![Finance Dashboard](https://img.shields.io/badge/React-18.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.3.6-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)

## ✨ Features

### 🎨 Design
- **Bento Box Layout** - Modern grid-based design with varied card sizes
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark Mode Toggle** - Switch between light and dark themes
- **Smooth Animations** - Hover effects and transitions throughout

### 📊 Dashboard Components
- **Balance Overview** - Total balance with trend indicator and mini chart
- **Income/Expense Cards** - Quick stat cards with percentage changes
- **Savings Goal Tracker** - Visual progress bar with completion percentage
- **Recent Transactions** - List of recent financial activities with icons
- **Quick Actions** - Fast access buttons for common tasks
- **Category Breakdown** - Spending analysis by category with progress bars

### 🛠️ Technical Features
- **TypeScript** - Full type safety and better development experience
- **Component-based Architecture** - Reusable and maintainable code structure
- **Context API** - State management for dark mode
- **Tailwind CSS** - Utility-first styling with custom design system
- **Lucide React Icons** - Beautiful, consistent iconography
- **Vite** - Lightning-fast development and build process

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shinobirules/Bento-Finance.git
   cd Bento-Finance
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
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation and dark mode toggle
│   ├── BalanceCard.tsx # Main balance display
│   ├── StatCard.tsx    # Income/Expense cards
│   ├── SavingsGoal.tsx # Progress tracker
│   ├── TransactionsList.tsx # Recent transactions
│   ├── QuickActions.tsx # Action buttons
│   └── CategoriesBreakdown.tsx # Spending categories
├── contexts/           # React Context providers
│   └── DarkModeContext.tsx # Dark mode state management
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors
- **Primary**: Indigo (#6366f1)
- **Success**: Green (#10b981) 
- **Danger**: Red (#ef4444)
- **Warning**: Amber (#f59e0b)

### Layout Breakpoints
- **Mobile**: < 768px (Single column)
- **Tablet**: 768px - 1024px (Responsive grid)
- **Desktop**: > 1024px (Full bento layout)

## 🌙 Dark Mode

The dashboard includes a fully integrated dark mode that:
- Automatically saves user preference
- Applies to all components consistently
- Maintains excellent contrast ratios
- Includes smooth color transitions

## 📱 Responsive Design

The bento box layout adapts beautifully across all screen sizes:

- **Desktop**: Full grid layout with varied card sizes
- **Tablet**: Optimized 2-column layout
- **Mobile**: Single column stack for optimal mobile experience

## 🔮 Future Enhancements

- [ ] Real-time data integration
- [ ] Interactive charts and graphs
- [ ] Transaction filtering and search
- [ ] Export functionality
- [ ] Multiple currency support
- [ ] Budget planning tools
- [ ] Notification system

## 🛠️ Built With

- **[React](https://reactjs.org/)** - Frontend framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Vite](https://vitejs.dev/)** - Build tool
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Lucide React](https://lucide.dev/)** - Icons
- **[PostCSS](https://postcss.org/)** - CSS processing

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/shinobirules/Bento-Finance/issues).

## 👨‍💻 Author

**shinobirules**
- GitHub: [@shinobirules](https://github.com/shinobirules)

## 🌟 Show Your Support

Give a ⭐️ if you like this project!

---

*Built with ❤️ using React and TypeScript*