# Complete MVP Structure for Churn Prediction Web App

## MVP Core Features (Essential for Launch)

### **Phase 1: Minimum Viable Product**

## 1. App Architecture

### **Frontend Structure (4 Core Pages)**

#### **Page 1: Dashboard (Landing)**
**URL:** `/dashboard`
**Purpose:** High-level overview and immediate action items

**Layout:**
```
Header: App Logo | Notifications | User Menu
Sidebar: Navigation Menu

Main Content:
┌─────────────────────────────────────────────────┐
│ KPI Cards Row                                   │
│ [At Risk] [Healthy] [Churn Rate] [Revenue Risk] │
├─────────────────────────────────────────────────┤
│ Risk Distribution Chart | Recent Alerts         │
├─────────────────────────────────────────────────┤
│ Customer Trend Graph (30 days)                  │
└─────────────────────────────────────────────────┘
```

**Essential Elements:**
- 4 KPI cards with current numbers
- Simple risk distribution (pie chart)
- Top 5 highest-risk customers with "Take Action" buttons
- 30-day trend line for total customers

#### **Page 2: Customer Risk List**
**URL:** `/customers`
**Purpose:** Browse and filter all customers by risk

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Search Bar | Risk Filter | Export Button        │
├─────────────────────────────────────────────────┤
│ Customer Table                                  │
│ Name | Risk Score | Risk Level | Last Active |  │
│ Actions                                         │
└─────────────────────────────────────────────────┘
```

**Essential Elements:**
- Searchable customer table
- Risk level filter (High/Medium/Low)
- Risk score (0-100)
- "View Details" button for each customer

#### **Page 3: Customer Detail**
**URL:** `/customer/:id`
**Purpose:** Deep dive into individual customer risk

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Customer Header: Name | Risk Score | Trend      │
├─────────────────────────────────────────────────┤
│ SHAP Explanation Chart                          │
├─────────────────────────────────────────────────┤
│ Recommended Actions                             │
│ [Send Discount] [Engagement Campaign] [Custom]  │
├─────────────────────────────────────────────────┤
│ Customer Data Summary                           │
└─────────────────────────────────────────────────┘
```

**Essential Elements:**
- Risk score with 30-day trend
- SHAP feature importance visualization
- 3 pre-defined action buttons
- Basic customer info (usage, billing, last activity)

#### **Page 4: Settings**
**URL:** `/settings`
**Purpose:** Configure data sources and basic settings

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ Data Connections                                │
│ ○ Mixpanel [Connected/Disconnected]            │
│ ○ Stripe [Connected/Disconnected]              │
├─────────────────────────────────────────────────┤
│ Model Settings                                  │
│ Prediction Frequency: [Daily/Weekly]           │
│ Risk Threshold: [High: 80% | Medium: 50%]      │
└─────────────────────────────────────────────────┘
```

**Essential Elements:**
- Connection status for Mixpanel and Stripe
- Basic model configuration
- Risk threshold settings

---

## 2. Technical MVP Stack

### **Backend Requirements**
```
API Endpoints (Minimum):
├── /api/dashboard          # KPIs and overview data
├── /api/customers          # Customer list with pagination
├── /api/customer/:id       # Individual customer details
├── /api/predict/:id        # Trigger prediction for customer
├── /api/shap/:id          # SHAP explanation data
├── /api/actions/:id       # Available actions for customer
└── /api/integrations      # Data source connections
```

### **Data Pipeline (Simplified)**
```
Data Sources → ETL Process → ML Model → SHAP → Frontend
     ↓              ↓           ↓         ↓        ↓
  Mixpanel    Feature Eng   XGBoost   Explain   Display
  Stripe      Clean Data    Predict   Factors   Actions
```

### **Database Schema (Core Tables)**
```sql
customers (id, name, email, created_at, mrr, last_active)
predictions (customer_id, risk_score, prediction_date, features_json)
shap_values (prediction_id, feature_name, shap_value)
actions (customer_id, action_type, status, created_at)
```

---

## 3. MVP Feature Specifications

### **Dashboard Features**
✅ **Must Have:**
- Real-time customer count (at risk vs healthy)
- Current month churn rate
- Revenue at risk calculation
- Top 5 highest risk customers
- Simple trend graph (customers over time)

❌ **Not in MVP:**
- Complex cohort analysis
- Historical comparisons beyond 30 days
- Advanced filtering

### **Customer List Features**
✅ **Must Have:**
- Paginated table (50 customers per page)
- Search by customer name/email
- Filter by risk level (High/Medium/Low)
- Sort by risk score, last activity
- Basic export (CSV)

❌ **Not in MVP:**
- Advanced filters
- Bulk actions
- Custom columns

### **Customer Detail Features**
✅ **Must Have:**
- Current risk score and 7-day trend
- SHAP top 5 features (bar chart)
- Customer basic info (MRR, signup date, last login)
- 3 action buttons: Discount, Email, Flag for Review

❌ **Not in MVP:**
- Complex SHAP visualizations
- Action history
- Custom action builder

### **Actions System (Simplified)**
✅ **Must Have:**
- Send 15% discount email (via email service)
- Send engagement email template
- Flag customer for manual review

❌ **Not in MVP:**
- Complex campaign builder
- A/B testing
- Multi-step workflows
- Campaign analytics

---

## 4. MVP User Flow

### **Primary User Journey:**
1. **Login** → Dashboard
2. **See alert** → "5 customers at high risk"
3. **Click alert** → Customer List (filtered to high risk)
4. **Select customer** → Customer Detail page
5. **Review SHAP** → Understand why they might churn
6. **Take action** → Click "Send Discount" button
7. **Confirmation** → Action logged and executed

### **Secondary Flows:**
- Browse all customers → Filter by risk → Review details
- Check dashboard trends → Investigate concerning patterns
- Configure settings → Update risk thresholds

---

## 5. MVP Success Metrics

### **Technical Metrics:**
- Model accuracy > 75%
- Page load times < 3 seconds
- 99% uptime for predictions
- Data sync every 24 hours

### **Business Metrics:**
- Users can identify at-risk customers in < 30 seconds
- Actions taken on 80% of high-risk customers
- 20% improvement in retention for actioned customers

---

## 6. Post-MVP Roadmap

### **Version 1.1 (Month 2):**
- Campaign builder
- Action history tracking
- Email template customization
- Advanced SHAP visualizations

### **Version 1.2 (Month 3):**
- Multi-step workflows
- A/B testing for campaigns
- Advanced analytics dashboard
- Team collaboration features

### **Version 2.0 (Month 4-6):**
- LLM-powered custom recommendations
- Automated campaign optimization
- Advanced reporting
- Additional data source integrations

---

## 7. Development Timeline (8-10 weeks)

**Week 1-2:** Backend setup, database, basic API endpoints
**Week 3-4:** ML pipeline, XGBoost integration, SHAP implementation
**Week 5-6:** Frontend development (React/Vue), basic UI components
**Week 7-8:** Integration testing, data source connections
**Week 9-10:** Polish, bug fixes, deployment

This MVP structure gives you a functional churn prediction app that solves the core problem while being achievable in a reasonable timeframe. You can validate the concept and gather user feedback before building more complex features.