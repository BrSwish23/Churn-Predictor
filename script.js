/**
 * ChurnGuard AI Dashboard - Fixed Navigation Implementation
 * All functionality working immediately with proper error handling
 */

// Application Data
const APP_DATA = {
  kpis: {
    atRisk: 47,
    healthy: 1237,
    churnRate: 3.6,
    revenueAtRisk: 112400
  },
  riskDistribution: {
    labels: ["High Risk", "Medium Risk", "Low Risk"],
    data: [47, 156, 1081],
    colors: ["#ef4444", "#f59e0b", "#10b981"]
  },
  customerTrend: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    totalCustomers: [1250, 1268, 1275, 1284],
    atRisk: [52, 48, 45, 47]
  },
  customers: [
    {
      id: 1,
      name: "Acme Corp",
      email: "contact@acme.com",
      avatar: "AC",
      riskScore: 94,
      riskLevel: "High",
      lastActive: "2 days ago",
      mrr: 2400
    },
    {
      id: 2, 
      name: "TechStart Inc",
      email: "hello@techstart.com",
      avatar: "TI",
      riskScore: 89,
      riskLevel: "High", 
      lastActive: "1 day ago",
      mrr: 1800
    },
    {
      id: 3,
      name: "Innovate Labs", 
      email: "team@innovatelabs.com",
      avatar: "IL",
      riskScore: 76,
      riskLevel: "Medium",
      lastActive: "5 days ago", 
      mrr: 3200
    },
    {
      id: 4,
      name: "Secure Cloud",
      email: "info@securecloud.com", 
      avatar: "SC",
      riskScore: 23,
      riskLevel: "Low",
      lastActive: "1 hour ago",
      mrr: 4500
    }
  ],
  shapData: {
    labels: ["Days Since Last Login", "Feature Usage Drop", "Support Tickets", "Payment Issues", "Session Duration"],
    values: [0.35, 0.28, 0.22, 0.12, 0.03]
  }
};

// Global variables
let charts = {};
let currentCustomer = null;
let filteredCustomers = [...APP_DATA.customers];

/**
 * Initialize the application immediately
 */
function initializeApp() {
  try {
    console.log('Initializing ChurnGuard Dashboard...');
    
    // Setup navigation immediately
    setupNavigation();
    
    // Setup sidebar toggle
    setupSidebar();
    
    // Populate customers table immediately
    populateCustomersTable();
    
    // Setup search and filters
    setupCustomerFilters();
    
    // Setup settings controls
    setupSettings();
    
    // Initialize charts when Chart.js is ready
    initializeCharts();
    
    console.log('ChurnGuard Dashboard initialized successfully');
    
  } catch (error) {
    console.error('Error initializing app:', error);
  }
}

/**
 * Setup navigation system
 */
function setupNavigation() {
  try {
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.dataset.page;
        if (page) {
          showPage(page);
        }
      });
    });
    
    // Setup back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showPage('customers');
      });
    }
    
  } catch (error) {
    console.error('Error setting up navigation:', error);
  }
}

/**
 * Show a specific page
 */
function showPage(pageId) {
  try {
    console.log('Navigating to page:', pageId);
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
      console.log('Showing page:', pageId);
    } else {
      console.error('Page not found:', pageId);
      return;
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.page === pageId) {
        link.classList.add('active');
      }
    });
    
    // Special handling for customer detail page
    if (pageId === 'customer-detail' && !currentCustomer) {
      // Default to first customer if none selected
      showCustomerDetail('Acme Corp');
    }
    
  } catch (error) {
    console.error('Error showing page:', error);
  }
}

/**
 * Setup sidebar toggle functionality
 */
function setupSidebar() {
    try {
      const sidebar = document.querySelector('.sidebar');
      const toggleBtn = document.querySelector('.sidebar-toggle');
      const mainContent = document.querySelector('.main-content');
      
      if (toggleBtn && sidebar && mainContent) {
        toggleBtn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          
          sidebar.classList.toggle('collapsed');
          const isCollapsed = sidebar.classList.contains('collapsed');
          this.setAttribute('aria-expanded', !isCollapsed);
          
          // Adjust main content margin based on sidebar state
          if (isCollapsed) {
            mainContent.style.marginLeft = '80px';
          } else {
            mainContent.style.marginLeft = '220px';
          }
          
          console.log('Sidebar toggled, collapsed:', isCollapsed);
        });
      }
      
      // Auto-collapse on mobile
      if (window.innerWidth <= 768 && sidebar && mainContent) {
        sidebar.classList.add('collapsed');
        mainContent.style.marginLeft = '0';
      }
      
    } catch (error) {
      console.error('Error setting up sidebar:', error);
    }
  }
/**
 * Initialize charts with proper error handling
 */
function initializeCharts() {
  try {
    // Wait for Chart.js to be available
    const checkChartJS = () => {
      if (typeof Chart !== 'undefined') {
        createCharts();
      } else {
        setTimeout(checkChartJS, 100);
      }
    };
    
    checkChartJS();
    
  } catch (error) {
    console.error('Error initializing charts:', error);
  }
}

/**
 * Create all charts
 */
function createCharts() {
  try {
    // Risk Distribution Chart
    const riskCtx = document.getElementById('riskChart');
    if (riskCtx) {
      charts.riskChart = new Chart(riskCtx, {
        type: 'doughnut',
        data: {
          labels: APP_DATA.riskDistribution.labels,
          datasets: [{
            data: APP_DATA.riskDistribution.data,
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
            borderColor: ['#1FB8CD', '#FFC185', '#B4413C'],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#f5f5f5',
                font: { family: 'Inter', size: 12 },
                usePointStyle: true,
                padding: 20
              }
            },
            tooltip: {
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              titleColor: '#f5f5f5',
              bodyColor: '#f5f5f5',
              borderColor: 'rgba(94, 82, 64, 0.2)',
              borderWidth: 1
            }
          }
        }
      });
    }

    // Customer Trend Chart
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
      charts.trendChart = new Chart(trendCtx, {
        type: 'line',
        data: {
          labels: APP_DATA.customerTrend.labels,
          datasets: [
            {
              label: 'Total Customers',
              data: APP_DATA.customerTrend.totalCustomers,
              borderColor: '#1FB8CD',
              backgroundColor: 'rgba(31, 184, 205, 0.1)',
              fill: true,
              tension: 0.4
            },
            {
              label: 'At Risk Customers',
              data: APP_DATA.customerTrend.atRisk,
              borderColor: '#FFC185',
              backgroundColor: 'rgba(255, 193, 133, 0.1)',
              fill: true,
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: {
                color: '#f5f5f5',
                font: { family: 'Inter', size: 12 },
                usePointStyle: true
              }
            },
            tooltip: {
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              titleColor: '#f5f5f5',
              bodyColor: '#f5f5f5',
              borderColor: 'rgba(94, 82, 64, 0.2)',
              borderWidth: 1
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(94, 82, 64, 0.2)' },
              ticks: { color: '#a7a9a9', font: { family: 'Inter', size: 11 } }
            },
            y: {
              grid: { color: 'rgba(94, 82, 64, 0.2)' },
              ticks: { color: '#a7a9a9', font: { family: 'Inter', size: 11 } }
            }
          }
        }
      });
    }

    // SHAP Chart for customer detail
    const shapCtx = document.getElementById('shapChart');
    if (shapCtx) {
      charts.shapChart = new Chart(shapCtx, {
        type: 'bar',
        data: {
          labels: APP_DATA.shapData.labels,
          datasets: [{
            label: 'Feature Importance',
            data: APP_DATA.shapData.values,
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
            borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: 'y',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              titleColor: '#f5f5f5',
              bodyColor: '#f5f5f5',
              borderColor: 'rgba(94, 82, 64, 0.2)',
              borderWidth: 1,
              callbacks: {
                label: function(context) {
                  return `Impact: ${(context.parsed.x * 100).toFixed(1)}%`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(94, 82, 64, 0.2)' },
              ticks: {
                color: '#a7a9a9',
                font: { family: 'Inter', size: 11 },
                callback: function(value) {
                  return (value * 100).toFixed(0) + '%';
                }
              }
            },
            y: {
              grid: { display: false },
              ticks: { color: '#a7a9a9', font: { family: 'Inter', size: 11 } }
            }
          }
        }
      });
    }

    console.log('Charts created successfully');
    
  } catch (error) {
    console.error('Error creating charts:', error);
  }
}

/**
 * Populate customers table
 */
function populateCustomersTable() {
  try {
    const tbody = document.getElementById('customers-table-body');
    if (!tbody) return;

    const customersToShow = filteredCustomers.length > 0 ? filteredCustomers : APP_DATA.customers;

    tbody.innerHTML = customersToShow.map(customer => `
      <tr class="customer-row" data-customer="${customer.name}">
        <td>
          <div class="table-customer">
            <div class="customer-avatar">${customer.avatar}</div>
            <div>
              <div class="customer-name">${customer.name}</div>
              <div class="customer-email">${customer.email}</div>
            </div>
          </div>
        </td>
        <td><span class="risk-score ${customer.riskLevel.toLowerCase()}">${customer.riskScore}%</span></td>
        <td><span class="status status--${customer.riskLevel.toLowerCase() === 'high' ? 'error' : customer.riskLevel.toLowerCase() === 'medium' ? 'warning' : 'success'}">${customer.riskLevel}</span></td>
        <td>${customer.lastActive}</td>
        <td>$${customer.mrr.toLocaleString()}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn--sm btn--primary view-customer-btn" data-customer="${customer.name}">View</button>
            <button class="btn btn--sm btn--outline contact-customer-btn" data-customer="${customer.name}">Contact</button>
          </div>
        </td>
      </tr>
    `).join('');
    
    // Add event listeners to table rows and buttons
    tbody.querySelectorAll('.customer-row').forEach(row => {
      row.addEventListener('click', function(e) {
        // Don't trigger if clicking on action buttons
        if (!e.target.closest('.table-actions')) {
          const customerName = this.dataset.customer;
          showCustomerDetail(customerName);
        }
      });
    });
    
    // Add event listeners to View buttons
    tbody.querySelectorAll('.view-customer-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const customerName = this.dataset.customer;
        showCustomerDetail(customerName);
      });
    });
    
    // Add event listeners to Contact buttons
    tbody.querySelectorAll('.contact-customer-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const customerName = this.dataset.customer;
        contactCustomer(customerName);
      });
    });
    
  } catch (error) {
    console.error('Error populating customers table:', error);
  }
}

/**
 * Show customer detail page
 */
function showCustomerDetail(customerName) {
  try {
    console.log('Showing customer detail for:', customerName);
    
    const customer = APP_DATA.customers.find(c => c.name === customerName);
    if (!customer) {
      console.error('Customer not found:', customerName);
      return;
    }

    currentCustomer = customer;
    
    // Populate customer detail page
    const elements = {
      'detail-name': customer.name,
      'detail-email': customer.email,
      'detail-avatar': customer.avatar,
      'detail-mrr': `$${customer.mrr.toLocaleString()}`,
      'detail-last-active': customer.lastActive,
      'detail-risk-score': `${customer.riskScore}%`,
      'detail-risk-level': `${customer.riskLevel} Risk`,
      'detail-last-login': customer.lastActive,
      'detail-features-used': '8/12',
      'detail-session-duration': '45 min avg',
      'detail-page-views': '23 (down 67%)',
      'detail-current-mrr': `$${customer.mrr.toLocaleString()}`,
      'detail-plan': 'Professional',
      'detail-next-billing': 'Dec 15, 2024',
      'detail-payment-method': 'Visa ****1234',
      'detail-open-tickets': '2',
      'detail-last-contact': '1 week ago',
      'detail-email-opens': '12% (down 45%)',
      'detail-feature-adoption': '67% (down 23%)',
      'detail-community-activity': 'None'
    };
    
    Object.entries(elements).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    });
    
    // Update risk score styling
    const riskScore = document.getElementById('detail-risk-score');
    const riskLevel = document.getElementById('detail-risk-level');
    if (riskScore) riskScore.className = `risk-score-large ${customer.riskLevel.toLowerCase()}`;
    if (riskLevel) riskLevel.className = `risk-label ${customer.riskLevel.toLowerCase()}`;

    showPage('customer-detail');
    
  } catch (error) {
    console.error('Error showing customer detail:', error);
  }
}

/**
 * Setup customer search and filters
 */
function setupCustomerFilters() {
  try {
    const searchInput = document.getElementById('customer-search');
    const riskFilter = document.getElementById('risk-filter');
    
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        filterCustomers();
      });
    }
    
    if (riskFilter) {
      riskFilter.addEventListener('change', function() {
        filterCustomers();
      });
    }
    
  } catch (error) {
    console.error('Error setting up customer filters:', error);
  }
}

/**
 * Filter customers based on search and risk level
 */
function filterCustomers() {
  try {
    const searchTerm = document.getElementById('customer-search')?.value.toLowerCase() || '';
    const riskFilter = document.getElementById('risk-filter')?.value || 'all';
    
    filteredCustomers = APP_DATA.customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm) ||
                          customer.email.toLowerCase().includes(searchTerm);
      
      const matchesFilter = riskFilter === 'all' || 
                          customer.riskLevel.toLowerCase() === riskFilter;
      
      return matchesSearch && matchesFilter;
    });
    
    populateCustomersTable();
    
  } catch (error) {
    console.error('Error filtering customers:', error);
  }
}

/**
 * Setup settings controls
 */
function setupSettings() {
  try {
    const highRiskSlider = document.getElementById('high-risk-slider');
    const mediumRiskSlider = document.getElementById('medium-risk-slider');
    const highRiskValue = document.getElementById('high-risk-value');
    const mediumRiskValue = document.getElementById('medium-risk-value');

    if (highRiskSlider && highRiskValue) {
      highRiskSlider.addEventListener('input', function() {
        highRiskValue.textContent = `${this.value}%`;
      });
    }

    if (mediumRiskSlider && mediumRiskValue) {
      mediumRiskSlider.addEventListener('input', function() {
        mediumRiskValue.textContent = `${this.value}%`;
      });
    }
    
    // Setup action buttons
    setupActionButtons();
    
  } catch (error) {
    console.error('Error setting up settings:', error);
  }
}

/**
 * Setup action buttons with event listeners
 */
function setupActionButtons() {
  try {
    // Setup action buttons on customer detail page
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('btn') && e.target.textContent.includes('Execute')) {
        executeAction('call');
      } else if (e.target.classList.contains('btn') && e.target.textContent.includes('Schedule')) {
        executeAction('email');
      } else if (e.target.classList.contains('btn') && e.target.textContent.includes('Update')) {
        executeAction('notes');
      }
    });
    
  } catch (error) {
    console.error('Error setting up action buttons:', error);
  }
}

/**
 * Execute action for customer
 */
function executeAction(actionType) {
  try {
    const actions = {
      call: 'Scheduling call with customer...',
      email: 'Sending feature adoption email...',
      notes: 'Updating customer success notes...'
    };
    
    const message = actions[actionType] || 'Executing action...';
    alert(message);
    console.log('Action executed:', actionType);
    
  } catch (error) {
    console.error('Error executing action:', error);
  }
}

/**
 * Contact customer
 */
function contactCustomer(customerName) {
  try {
    alert(`Contacting ${customerName}...`);
    console.log('Contacting customer:', customerName);
  } catch (error) {
    console.error('Error contacting customer:', error);
  }
}

/**
 * Configure connection
 */
function configureConnection(service) {
  try {
    alert(`Opening ${service} configuration...`);
    console.log('Configuring:', service);
  } catch (error) {
    console.error('Error configuring connection:', error);
  }
}

/**
 * Connect service
 */
function connectService(service) {
  try {
    alert(`Connecting to ${service}...`);
    console.log('Connecting to:', service);
  } catch (error) {
    console.error('Error connecting service:', error);
  }
}

/**
 * Save settings
 */
function saveSettings() {
  try {
    const frequency = document.getElementById('prediction-frequency')?.value;
    const highRisk = document.getElementById('high-risk-slider')?.value;
    const mediumRisk = document.getElementById('medium-risk-slider')?.value;
    
    console.log('Saving settings:', { frequency, highRisk, mediumRisk });
    alert('Settings saved successfully!');
    
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

/**
 * Reset settings to defaults
 */
function resetSettings() {
  try {
    const highRiskSlider = document.getElementById('high-risk-slider');
    const mediumRiskSlider = document.getElementById('medium-risk-slider');
    const highRiskValue = document.getElementById('high-risk-value');
    const mediumRiskValue = document.getElementById('medium-risk-value');
    const frequency = document.getElementById('prediction-frequency');

    if (highRiskSlider && highRiskValue) {
      highRiskSlider.value = 85;
      highRiskValue.textContent = '85%';
    }

    if (mediumRiskSlider && mediumRiskValue) {
      mediumRiskSlider.value = 50;
      mediumRiskValue.textContent = '50%';
    }
    
    if (frequency) {
      frequency.value = 'daily';
    }

    alert('Settings reset to defaults');
    console.log('Settings reset to defaults');
    
  } catch (error) {
    console.error('Error resetting settings:', error);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Handle window resize for responsive behavior
window.addEventListener('resize', function() {
  try {
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth <= 768 && sidebar) {
      sidebar.classList.add('collapsed');
    }
  } catch (error) {
    console.error('Error handling resize:', error);
  }
});

// Global functions for inline onclick handlers (backup)
window.showPage = showPage;
window.showCustomerDetail = showCustomerDetail;
window.executeAction = executeAction;
window.contactCustomer = contactCustomer;
window.configureConnection = configureConnection;
window.connectService = connectService;
window.saveSettings = saveSettings;
window.resetSettings = resetSettings;