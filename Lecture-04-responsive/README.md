# 🌐 Personal Portfolio Website

A modern, responsive portfolio website showcasing web development skills and projects. Built with vanilla HTML, CSS, and JavaScript featuring smooth animations, interactive elements, and a professional design.

## ✨ Features

### 🎨 Design & UI
- **Responsive Design** - Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern Gradient Theme** - Beautiful purple gradient color scheme with smooth transitions
- **Animated Preloader** - Loading spinner with fade-out animation
- **Smooth Scrolling** - Seamless navigation between sections
- **Floating Icons** - Animated technology icons with parallax effects
- **Interactive Hover Effects** - Dynamic hover animations on cards and buttons

### 📱 Navigation
- **Fixed Navigation Bar** - Sticky navbar with scroll effects and active section highlighting
- **Mobile-Friendly Menu** - Hamburger menu for mobile devices with smooth slide-in animation
- **Scroll to Top Button** - Quick navigation back to the top of the page
- **Scroll Indicator** - Animated mouse scroll indicator on hero section

### 🎯 Sections

1. **Hero Section**
   - Dynamic typing effect displaying multiple roles
   - Call-to-action buttons
   - Social media links
   - Animated code illustration

2. **About Section**
   - Professional introduction
   - Image with hover overlay effects
   - Animated statistics counter (Projects, Experience, Clients)
   - Lead paragraph and detailed bio

3. **Skills Section**
   - 8 technology skill cards
   - Animated progress bars
   - Skill percentage indicators
   - Technologies: HTML5, CSS3, JavaScript, React, Node.js, SASS, Git, MongoDB

4. **Projects Section**
   - 6 featured project showcases
   - Project image overlays with links
   - Technology tags
   - GitHub and live preview links
   - Projects include: E-Commerce Platform, Weather App, Portfolio Template, Task Manager, Analytics Dashboard, Restaurant Website

5. **Services Section**
   - 6 service offerings
   - Icon-based service cards
   - Services: Web Development, Responsive Design, UI/UX Design, SEO Optimization, Website Maintenance, Performance Optimization

6. **Contact Section**
   - Contact form with validation
   - Contact information display
   - Email, phone, and location details
   - Success notification system

7. **Footer**
   - Social media links
   - Copyright information
   - Branding elements

### 🚀 Interactive Features
- **Intersection Observer** - Elements fade in on scroll
- **Lazy Loading** - Images load as they enter viewport
- **Form Validation** - Client-side form validation
- **Notification System** - Toast notifications for form submissions
- **Parallax Effects** - Floating icons with parallax scrolling
- **Counter Animation** - Animated number counters in statistics
- **Progress Bars** - Animated skill progress bars on scroll

### ⚡ Performance
- **Optimized Assets** - CDN-hosted fonts and icons
- **Debounced Scroll Events** - Performance-optimized scroll handlers
- **CSS Animations** - Hardware-accelerated transforms
- **Minimal Dependencies** - Only Font Awesome for icons

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (ES6+)** - Vanilla JavaScript for interactivity
- **Google Fonts** - Poppins and Fira Code fonts
- **Font Awesome 6.4.0** - Icon library

## 📁 Project Structure

```
portfolio/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## 🚀 Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/your-repo-name.git
   ```

2. **Navigate to project directory**
   ```bash
   cd your-repo-name
   ```

3. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server like Live Server (VS Code extension)

### Live Server (Recommended)

If using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📤 Uploading to GitHub

### If repository already exists online:

1. **Initialize Git (if not already initialized)**
   ```bash
   git init
   ```

2. **Add the remote repository**
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   ```

3. **Add all files**
   ```bash
   git add .
   ```

4. **Commit changes**
   ```bash
   git commit -m "Initial commit: Add portfolio website files"
   ```

5. **Pull existing changes (if any)**
   ```bash
   git pull origin main --rebase
   ```
   *Note: Replace 'main' with 'master' if that's your default branch*

6. **Push to GitHub**
   ```bash
   git push -u origin main
   ```

### For future updates:

```bash
git add .
git commit -m "Description of changes"
git push
```

## 🌐 Deployment

### GitHub Pages

1. Go to your repository settings
2. Navigate to "Pages" section
3. Select source branch (usually `main`)
4. Select root folder (`/`)
5. Click "Save"
6. Your site will be live at: `https://yourusername.github.io/your-repo-name/`

### Other Hosting Options
- **Netlify** - Drag and drop or connect GitHub repo
- **Vercel** - Import GitHub repository
- **Cloudflare Pages** - Connect GitHub repository

## 🎨 Customization

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
}
```

### Update Content
- **Personal Info**: Edit text in `index.html`
- **Projects**: Update project cards in the Projects section
- **Skills**: Modify skill percentages and technologies
- **Social Links**: Replace `#` with your actual social media URLs

### Add Images
Replace placeholder images:
```html
<img src="https://via.placeholder.com/..." alt="...">
```
With your own images:
```html
<img src="path/to/your/image.jpg" alt="...">
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 To-Do / Future Enhancements

- [ ] Add dark mode toggle
- [ ] Integrate blog section
- [ ] Add backend for contact form
- [ ] Include testimonials section
- [ ] Add project filtering
- [ ] Implement custom cursor effect
- [ ] Add more animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Oguedoihu Chigozirim**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: chigozirim@example.com

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Inspiration from modern portfolio designs

---

⭐ **Star this repository if you found it helpful!**

Made with ❤️ by Chigozirim
