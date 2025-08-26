# 🛡️ Cybersecurity Roadmap - Modern React Website

A beautiful, interactive cybersecurity learning roadmap built with **React**, **Tailwind CSS**, and **Framer Motion**. This modern website provides a structured learning path from beginner to expert level, with comprehensive resources, certifications, and tools.

## ✨ **Features**

### 🎯 **Modern UI/UX Design**
- **Professional Interface** - Clean, minimalist design with smooth animations
- **Dark/Light Mode** - Automatic theme switching with user preference persistence
- **Fully Responsive** - Optimized for all devices (desktop, tablet, mobile)
- **Smooth Animations** - Framer Motion animations for enhanced user experience
- **Modern Typography** - Inter font with excellent readability

### 🗺️ **Interactive Learning Roadmap**
- **3 Learning Stages** - Beginner → Intermediate → Advanced progression
- **Collapsible Sections** - Click to expand/collapse each stage
- **Progress Tracking** - Checkboxes to mark completed topics
- **Visual Progress Bars** - See your progress at each stage
- **Interactive Cards** - Hover effects and smooth transitions

### 🔍 **Advanced Search & Filtering**
- **Global Search** - Search across all topics, resources, tools, and certifications
- **Smart Filtering** - Filter by type, level, and category
- **Real-time Results** - Instant search with loading states
- **Keyboard Shortcuts** - Ctrl+K to open search modal

### 📚 **Comprehensive Resources**
- **Free Courses** - Curated list of free cybersecurity learning materials
- **Premium Training** - Professional courses and certifications
- **Practice Labs** - Hands-on learning environments and CTF challenges
- **Essential Tools** - Professional cybersecurity tools with descriptions

### 🏆 **Professional Certifications**
- **Entry Level** - CompTIA Security+, Network+ for beginners
- **Intermediate** - OSCP, CEH for experienced professionals
- **Advanced** - CISSP, SANS GIAC for senior positions
- **Cost & Duration** - Transparent pricing and time requirements

### 🛠️ **Essential Tools Section**
- **Network Analysis** - Wireshark, Nmap for network security
- **Vulnerability Assessment** - Nessus, OpenVAS for security scanning
- **Exploitation Tools** - Metasploit, Burp Suite for testing
- **Digital Forensics** - Autopsy, FTK Imager for investigations

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cybersecurity-roadmap
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### **Build for Production**
```bash
npm run build
npm start
```

## 🏗️ **Project Structure**

```
cybersecurity-roadmap/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── components/             # React components
│   ├── Navbar.tsx         # Navigation bar with theme toggle
│   ├── Hero.tsx           # Hero section with CTA
│   ├── RoadmapSection.tsx # Main roadmap with stages
│   ├── ResourcesSection.tsx # Learning resources
│   ├── CertificationsSection.tsx # Professional certifications
│   ├── ToolsSection.tsx   # Cybersecurity tools
│   ├── Footer.tsx         # Footer with links
│   ├── SearchModal.tsx    # Search modal with filters
│   └── ProgressTracker.tsx # Progress tracking widget
├── data/                   # Data files
│   └── roadmap-data.ts    # All roadmap content
├── tailwind.config.js     # Tailwind CSS configuration
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🎨 **Design System**

### **Colors**
- **Primary**: Blue (#3B82F6)
- **Secondary**: Green (#10B981)
- **Accent**: Purple (#8B5CF6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### **Typography**
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights for hierarchy
- **Body**: Regular weight for readability

### **Components**
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Primary, secondary, and outline variants
- **Badges**: Color-coded for different levels
- **Progress Bars**: Animated progress indicators

## 🔧 **Customization**

### **Adding New Topics**
Edit `data/roadmap-data.ts` to add new learning topics:

```typescript
{
  id: "new-topic",
  title: "New Topic Name",
  description: "Topic description",
  icon: "IconName", // Lucide React icon name
  resources: [
    {
      name: "Resource Name",
      type: "certification",
      url: "https://example.com"
    }
  ],
  estimatedTime: "2-3 months",
  difficulty: "beginner"
}
```

### **Modifying Colors**
Update `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
  // ... other colors
}
```

### **Adding New Sections**
Create new components in the `components/` directory and import them in `page.tsx`.

## 📱 **Responsive Design**

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌙 **Theme System**

- **Automatic Detection**: Detects user's system preference
- **Manual Toggle**: Click the sun/moon icon in the navbar
- **Persistence**: Saves theme preference in localStorage
- **Smooth Transitions**: Animated theme switching

## 🎭 **Animations**

Built with **Framer Motion** for smooth, performant animations:
- **Fade In**: Elements appear with opacity transitions
- **Slide Up**: Content slides up from below
- **Scale**: Interactive elements scale on hover
- **Stagger**: Sequential animations for lists

## 🔍 **Search Functionality**

- **Global Search**: Search across all content
- **Smart Filtering**: Filter by type and difficulty level
- **Real-time Results**: Instant search with debouncing
- **Keyboard Navigation**: Full keyboard support

## 📊 **Progress Tracking**

- **Topic Completion**: Checkboxes for each learning topic
- **Stage Progress**: Visual progress bars for each stage
- **Overall Progress**: Circular progress indicator
- **Local Storage**: Progress persists across sessions

## 🚀 **Deployment**

### **Vercel (Recommended)**
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### **Netlify**
1. Build the project: `npm run build`
2. Deploy the `out` folder

### **Other Platforms**
The website works on any static hosting platform that supports Next.js.

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License.

## 🙏 **Acknowledgments**

- **Lucide React** for beautiful icons
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Next.js** for the React framework

## 📞 **Support**

If you have questions or need help:
- Create an issue on GitHub
- Check the documentation
- Review the code examples

---

**Built with ❤️ for the cybersecurity community**

*Empowering the next generation of security professionals through structured learning and professional development.*
