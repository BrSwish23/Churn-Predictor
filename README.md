# Churn Predictor - HTML Prototype

A fully functional HTML prototype of a customer churn prediction web application based on the MVP structure specification.

## 🚀 Features

### **Dashboard Page**
- **KPI Cards**: Real-time metrics for at-risk customers, healthy customers, churn rate, and revenue at risk
- **Risk Distribution Chart**: Interactive doughnut chart showing customer risk levels
- **Recent Alerts**: Actionable notifications with direct links to customer lists
- **Customer Trend Graph**: 30-day trend visualization for total vs. at-risk customers
- **Top Risk Customers**: Actionable customer cards with risk scores and quick action buttons

### **Customer Risk List Page**
- **Search & Filter**: Real-time search and risk level filtering
- **Customer Table**: Comprehensive view with risk scores, levels, and MRR
- **Export Functionality**: CSV export of customer data
- **Pagination**: Navigate through large customer datasets

### **Customer Detail Page**
- **Risk Assessment**: Current risk score with trend indicators
- **SHAP Explanation**: Feature importance visualization explaining why a customer is at risk
- **Action Buttons**: Three pre-defined actions (Discount, Engagement, Flag for Review)
- **Customer Data Summary**: Usage metrics, billing information, and support history

### **Settings Page**
- **Data Connections**: Status and management of Mixpanel and Stripe integrations
- **Model Configuration**: Adjustable risk thresholds and prediction frequency
- **Real-time Updates**: Dynamic KPI adjustments based on threshold changes

## 🛠️ Technical Implementation

### **Frontend Technologies**
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript ES6+**: Class-based architecture with modern async/await patterns
- **Chart.js**: Interactive data visualizations
- **Font Awesome**: Professional iconography

### **Key Features**
- **Responsive Design**: Mobile-first approach with breakpoints at 1024px, 768px, and 480px
- **SPA Navigation**: Single-page application with smooth page transitions
- **Interactive Charts**: Real-time data visualization with hover effects
- **Form Validation**: Input validation and user feedback
- **Notification System**: Toast notifications for user actions

### **Architecture**
- **Modular JavaScript**: Class-based structure for maintainability
- **Event-Driven**: Comprehensive event handling for user interactions
- **Chart Management**: Centralized chart creation and management
- **State Management**: Local state handling for page navigation and data

## 📱 Responsive Design

The prototype is fully responsive across all device sizes:

- **Desktop (1024px+)**: Full sidebar navigation with multi-column layouts
- **Tablet (768px-1024px)**: Adjusted layouts with optimized spacing
- **Mobile (768px and below)**: Stacked layouts with mobile-optimized navigation
- **Small Mobile (480px and below)**: Compact layouts with essential functionality

## 🎨 Design System

### **Color Palette**
- **Primary**: Blue (#3b82f6) - Main actions and links
- **Success**: Green (#10b981) - Positive indicators and completed actions
- **Warning**: Orange (#f59e0b) - Medium risk and caution states
- **Danger**: Red (#ef4444) - High risk and critical alerts
- **Neutral**: Gray scale (#f8fafc to #1e293b) - Text and backgrounds

### **Typography**
- **System Fonts**: Optimized for readability across platforms
- **Hierarchy**: Clear heading structure (H1-H4) with consistent spacing
- **Readability**: High contrast ratios and appropriate line heights

### **Components**
- **Cards**: Consistent shadow and border radius for content containers
- **Buttons**: Multiple variants (primary, secondary, warning) with hover states
- **Forms**: Clean input styling with focus states and validation
- **Tables**: Responsive data tables with hover effects

## 🚀 Getting Started

### **Prerequisites**
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### **Installation**
1. Clone or download the project files
2. Ensure all files are in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`

### **Running the Prototype**
1. **Direct File Opening**: Simply open `index.html` in your web browser
2. **Local Server** (recommended for development):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
3. Navigate to `http://localhost:8000` in your browser

## 🔧 Customization

### **Modifying Data**
- **KPI Numbers**: Update values in the HTML for dashboard metrics
- **Customer Data**: Modify the customer table data in the HTML
- **Chart Data**: Adjust chart configurations in `script.js`

### **Styling Changes**
- **Colors**: Modify CSS custom properties in `styles.css`
- **Layouts**: Adjust grid and flexbox properties
- **Components**: Customize component styles and animations

### **Functionality Extensions**
- **New Pages**: Add additional pages following the existing pattern
- **Charts**: Integrate additional Chart.js visualizations
- **Actions**: Extend the action system with new customer interventions

## 📊 Data Sources

The prototype includes realistic sample data for demonstration:

- **Customer Metrics**: 1,281 total customers with risk distribution
- **Risk Scores**: Range from 23% (low risk) to 94% (high risk)
- **Revenue Data**: MRR ranging from $1,800 to $4,500
- **Activity Patterns**: Simulated login patterns and feature usage

## 🔮 Future Enhancements

### **Phase 1.1 Features**
- Campaign builder with email templates
- Action history tracking
- Advanced SHAP visualizations
- Customer segmentation tools

### **Phase 1.2 Features**
- Multi-step workflow automation
- A/B testing for retention campaigns
- Advanced analytics dashboard
- Team collaboration features

### **Phase 2.0 Features**
- LLM-powered recommendations
- Automated campaign optimization
- Predictive analytics insights
- Additional data source integrations

## 🧪 Testing

### **Browser Compatibility**
- **Chrome**: 90+ (Full support)
- **Firefox**: 88+ (Full support)
- **Safari**: 14+ (Full support)
- **Edge**: 90+ (Full support)

### **Device Testing**
- **Desktop**: Tested on Windows, macOS, and Linux
- **Mobile**: Tested on iOS Safari and Android Chrome
- **Tablet**: Tested on iPad and Android tablets

## 📝 Development Notes

### **Code Structure**
- **HTML**: Semantic structure with ARIA labels for accessibility
- **CSS**: BEM methodology with responsive design patterns
- **JavaScript**: ES6+ classes with event-driven architecture

### **Performance Considerations**
- **Lazy Loading**: Charts are created only when needed
- **Event Delegation**: Efficient event handling for dynamic content
- **CSS Optimization**: Minimal CSS with efficient selectors

### **Accessibility Features**
- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color ratios
- **Semantic HTML**: Proper heading hierarchy and landmarks

## 🤝 Contributing

This prototype serves as a foundation for the full churn prediction application. To contribute:

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Test thoroughly**
5. **Submit a pull request**

## 📄 License

This prototype is provided as-is for demonstration and development purposes.

## 🆘 Support

For questions or issues with the prototype:

1. **Check the browser console** for JavaScript errors
2. **Verify file structure** matches the installation requirements
3. **Test in different browsers** to isolate compatibility issues
4. **Review the code comments** for implementation details

---

**Built with ❤️ for customer retention and churn prevention**

