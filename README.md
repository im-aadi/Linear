# Linear Clone - Project Management Application

A modern, fully functional project management application inspired by Linear, built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Dashboard**: Overview with statistics, recent issues, project progress, and activity feed
- **Project Management**: Create, edit, delete, and track projects with progress monitoring
- **Issue Tracking**: Kanban board and list views for managing issues with status tracking
- **Team Management**: Organize teams, manage members, and track team performance
- **Settings**: Comprehensive user preferences and application configuration

### Key Features
- **Responsive Design**: Modern UI that works on all devices
- **Real-time Updates**: Dynamic data management with React state
- **Search & Filtering**: Advanced search and filtering capabilities
- **Modal System**: Interactive forms for creating and editing items
- **Status Management**: Visual status indicators and progress tracking
- **User Experience**: Intuitive navigation and smooth interactions

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React for beautiful, consistent icons
- **Routing**: React Router for navigation
- **Build Tool**: Vite for fast development and building
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Sidebar.tsx     # Main navigation sidebar
├── pages/              # Application pages
│   ├── Dashboard.tsx   # Main dashboard view
│   ├── Projects.tsx    # Project management
│   ├── Issues.tsx      # Issue tracking
│   ├── Teams.tsx       # Team management
│   └── Settings.tsx    # User settings
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd linear-clone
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
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Usage

### Dashboard
- View project statistics and recent activity
- Monitor team performance and project progress
- Quick access to recent issues and updates

### Projects
- Create new projects with detailed information
- Track project progress and status
- Manage project teams and deadlines
- Search and filter projects

### Issues
- Switch between Kanban board and list views
- Create and assign issues to team members
- Track issue status and priority
- Filter issues by status, priority, and assignee

### Teams
- Create and manage teams
- Add and remove team members
- View team statistics and performance
- Manage team projects and issues

### Settings
- Update user profile information
- Configure notification preferences
- Manage security settings
- Customize appearance and preferences

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for main actions and highlights
- **Success**: Green for completed items and positive states
- **Warning**: Yellow for in-progress and attention items
- **Error**: Red for high priority and error states
- **Neutral**: Gray scale for text and backgrounds

### Components
- **Cards**: Consistent container styling with shadows
- **Buttons**: Primary and secondary button variants
- **Forms**: Styled input fields and form elements
- **Modals**: Overlay dialogs for forms and details
- **Status Badges**: Color-coded status indicators

## 🔧 Customization

### Adding New Features
1. Create new components in the `components/` directory
2. Add new pages in the `pages/` directory
3. Update routing in `App.tsx`
4. Add navigation items in `Sidebar.tsx`

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Use Tailwind utility classes for component styling

### Data Management
- Replace mock data with real API calls
- Implement state management (Redux, Zustand, etc.)
- Add data persistence and synchronization

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Mobile-friendly interface with collapsible navigation

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the deployment prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag the `dist/` folder to Netlify
3. Configure build settings if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Linear](https://linear.app) - the amazing project management tool
- Built with modern web technologies and best practices
- Icons provided by [Lucide](https://lucide.dev)

## 📞 Support

If you have any questions or need help:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Happy coding! 🎉**
