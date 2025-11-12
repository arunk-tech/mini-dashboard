// ==================== JAVASCRIPT LOGIC ====================

// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');

mobileMenuBtn.addEventListener('click', function () {
  sidebar.classList.toggle('show');
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle('hidden');
  }
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function (e) {
  if (
    window.innerWidth <= 768 &&
    !sidebar.contains(e.target) &&
    !mobileMenuBtn.contains(e.target) &&
    sidebar.classList.contains('show')
  ) {
    sidebar.classList.remove('show');
  }
});

// Handle window resize
window.addEventListener('resize', function () {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('show');
    sidebar.classList.remove('hidden');
    mainContent.classList.remove('expanded');
  } else {
    sidebar.classList.add('hidden');
    mainContent.classList.add('expanded');
  }
});

// Initialize responsive behavior
if (window.innerWidth <= 768) {
  sidebar.classList.add('hidden');
  mainContent.classList.add('expanded');
}

// Loading animations
window.addEventListener('load', function () {
  setTimeout(() => {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('loaded');
      }, index * 100);
    });
  }, 200);
});

// Chart initialization
function initializeCharts() {
  // Revenue Chart
  const revenueCtx = document.getElementById('revenue-chart').getContext('2d');
  new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      datasets: [
        {
          label: 'Revenue',
          data: [45000, 52000, 48000, 61000, 58000, 67000],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#3B82F6',
          pointBorderColor: '#1E40AF',
          pointHoverBackgroundColor: '#1E40AF',
          pointHoverBorderColor: '#3B82F6',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
        x: { grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
      },
    },
  });

  // Category Chart (Doughnut)
  const categoryCtx = document.getElementById('category-chart').getContext('2d');
  new Chart(categoryCtx, {
    type: 'doughnut',
    data: {
      labels: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'],
      datasets: [
        {
          data: [35, 25, 20, 12, 8],
          backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#94A3B8', padding: 20, usePointStyle: true },
        },
      },
    },
  });

  // Products Chart (Bar)
  const productsCtx = document.getElementById('products-chart').getContext('2d');
  new Chart(productsCtx, {
    type: 'bar',
    data: {
      labels: ['MacBook Pro', 'iPhone 15', 'iPad Pro', 'Apple Watch', 'AirPods Pro'],
      datasets: [
        {
          label: 'Sales',
          data: [89, 76, 65, 54, 43],
          backgroundColor: '#10B981',
          borderColor: '#059669',
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
        x: { grid: { display: false }, ticks: { color: '#94A3B8' } },
      },
    },
  });

  // Customer Acquisition Chart (Line)
  const acquisitionCtx = document.getElementById('acquisition-chart').getContext('2d');
  new Chart(acquisitionCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'New Customers',
          data: [120, 190, 150, 250, 220, 300],
          borderColor: '#F59E0B',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#F59E0B',
          pointBorderColor: '#D97706',
          pointHoverBackgroundColor: '#D97706',
          pointHoverBorderColor: '#F59E0B',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
        x: { grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
      },
    },
  });
}

// Initialize charts when page loads
window.addEventListener('load', function () {
  setTimeout(initializeCharts, 1000);
});

// Animate KPI values on load
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);

    if (element.id === 'total-revenue') {
      element.textContent = '$' + current.toLocaleString();
    } else if (element.id === 'conversion-rate' || element.id === 'return-rate') {
      element.textContent = (current / 100).toFixed(2) + '%';
    } else if (element.id === 'avg-order-value') {
      element.textContent = '$' + (current / 100).toFixed(2);
    } else {
      element.textContent = current.toLocaleString();
    }

    if (progress < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}

// Start KPI animations after page load
window.addEventListener('load', function () {
  setTimeout(() => {
    animateValue(document.getElementById('total-revenue'), 0, 847392, 2000);
    animateValue(document.getElementById('total-orders'), 0, 2847, 2000);
    animateValue(document.getElementById('active-customers'), 0, 12847, 2000);
    animateValue(document.getElementById('conversion-rate'), 0, 424, 2000);
    animateValue(document.getElementById('avg-order-value'), 0, 29750, 2000);
    animateValue(document.getElementById('return-rate'), 0, 210, 2000);
  }, 1500);
});

// Hover effects for nav items
document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('mouseenter', function () {
    this.style.transform = 'translateX(8px)';
  });
  item.addEventListener('mouseleave', function () {
    if (!this.classList.contains('active')) {
      this.style.transform = 'translateX(0)';
    }
  });
});

console.log('[v0] Dark theme analytics dashboard initialized successfully');

