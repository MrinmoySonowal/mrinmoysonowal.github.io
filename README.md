# Mrinmoy Sonowal - Portfolio Website

A modern, dynamic portfolio website showcasing my work as a Software Developer and Photographer. Built with vanilla JavaScript, Firebase, and modern web technologies.

## 🌟 Features

- **Modern Design**: Responsive design with dark/light mode toggle
- **Dynamic Content**: Firebase integration for real-time content management
- **Social Integration**: Links to LinkedIn and Instagram profiles
- **Interactive Animations**: GSAP and AOS animations for smooth user experience
- **Contact Management**: Firebase-powered contact form with email notifications
- **Performance Optimized**: Lazy loading, code splitting, and PWA capabilities
- **SEO Friendly**: Optimized meta tags and structured data

## 🚀 Live Demo

**Production Site**: [https://mrinmoysonowal.github.io/](https://mrinmoysonowal.github.io/)

## 🛠️ Tech Stack

### Frontend
- **Vanilla JavaScript** (ES6+)
- **Bootstrap 5** for responsive design
- **GSAP** for advanced animations
- **AOS** (Animate On Scroll) for scroll animations
- **Typed.js** for typing animations
- **Particles.js** for background effects
- **Chart.js** for data visualization

### Backend & Services
- **Firebase**
  - Firestore (Database)
  - Storage (File storage)
  - Analytics (User tracking)
- **Netlify** (Hosting & Deployment)

### APIs & Integrations
- **EmailJS** for contact form submissions

## 📁 Project Structure

```
├── src/
│   ├── animations/          # Animation configurations
│   ├── app/                 # Main application logic
│   ├── components/          # Reusable components
│   ├── effects/             # Visual effects (particles, etc.)
│   ├── firebase/            # Firebase configuration and services
│   ├── social/              # Social media integrations
│   └── utils/               # Utility functions
├── assets/
│   ├── css/                 # Stylesheets
│   ├── js/                  # Legacy JavaScript files
│   ├── images/              # Image assets
│   └── html/                # HTML partials
├── dist/                    # Built files for production
├── index.html               # Main HTML file
├── style.css                # Main stylesheet
├── manifest.json            # PWA manifest
└── vite.config.js           # Vite configuration
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/mrinmoysonowal/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Firestore Database
   - Enable Storage
   - Enable Analytics
   - Copy your Firebase config and update `src/firebase/config.js`

4. **Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 🚀 Deployment

### Netlify Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Add environment variables in Netlify dashboard

3. **Custom Domain (Optional)**
   - Add your custom domain in Netlify settings
   - Configure DNS records as instructed

### Manual Deployment

1. **Build and upload**
   ```bash
   npm run build
   # Upload dist/ folder to your hosting provider
   ```

## 📊 Features Overview

### Dynamic Content Management
- **Projects**: Managed through Firebase Firestore
- **Skills**: Dynamic skill bars with progress animation
- **Timeline**: Work experience and education timeline
- **Gallery**: Images stored in Firebase Storage

### Social Media Integration
- **LinkedIn**: Professional profile
- **Instagram**: Photography profile

### Performance Features
- **Lazy Loading**: Images and content load on demand
- **Code Splitting**: Optimized bundle sizes
- **Service Worker**: Offline functionality
- **Image Optimization**: Automatic image compression

### Analytics & Tracking
- **Firebase Analytics**: User behavior tracking
- **Contact Form Analytics**: Submission tracking
- **Performance Monitoring**: Core Web Vitals
- **Social Engagement**: Click tracking on social links

## 🎨 Customization

### Themes
- Light/Dark mode toggle
- Custom CSS variables for easy theming
- Responsive design for all devices

### Content Updates
- **Projects**: Add/edit through Firebase console
- **Skills**: Update skill levels and add new technologies
- **Social Posts**: Automatic updates via API integration
- **Contact Info**: Centralized in Firebase configuration

## 🔒 Security & Privacy

### Data Protection
- **GDPR Compliance**: Cookie consent and data handling
- **Secure APIs**: Environment variables for sensitive data
- **Rate Limiting**: Contact form submission limits
- **Input Validation**: XSS and injection protection

### Firebase Security Rules
```javascript
// Firestore Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /contacts/{document} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

## 📈 Performance Metrics

### Target Scores
- **Lighthouse Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 95+
- **SEO**: 95+
- **Page Load Speed**: < 3 seconds

### Optimization Techniques
- Image compression and WebP format
- CSS and JavaScript minification
- Critical CSS inlining
- Resource preloading
- CDN usage for static assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Mrinmoy Sonowal**
- **Email**: mrinmoy.mly.sonowal@gmail.com
- **LinkedIn**: [linkedin.com/in/mrinmoys](https://uk.linkedin.com/in/mrinmoys)
- **Instagram**: [@mrinmoys.clicks](https://www.instagram.com/mrinmoys.clicks)
- **GitHub**: [github.com/mrinmoysonowal](https://github.com/mrinmoysonowal)

## 🙏 Acknowledgments

- **Bootstrap** for the responsive framework
- **Firebase** for backend services
- **GSAP** for smooth animations
- **Netlify** for hosting and deployment
- **Unsplash/Pexels** for placeholder images
- **Font Awesome** for icons
- **Google Fonts** for typography

---

⭐ **Star this repository if you found it helpful!**

Built with ❤️ by Mrinmoy Sonowal