// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mainContent = document.getElementById('mainContent');

function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
}

// Close sidebar on window resize if open
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Date and Time Functions
function updateDateTimeAndGreeting() {
    const now = new Date();
    const hours = now.getHours();
    
    let greeting = "Good Morning";
    let emoji = "🌅";
    if (hours >= 12 && hours < 18) {
        greeting = "Good Afternoon";
        emoji = "☀️";
    } else if (hours >= 18) {
        greeting = "Good Evening";
        emoji = "🌙";
    }
    
    const greetingElement = document.getElementById("greetingText");
    if (greetingElement) {
        greetingElement.textContent = `${greeting}, Admin`;
    }
    
    const dateElement = document.getElementById("todayDate");
    if (dateElement) {
        const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString(undefined, dateOptions);
    }
    
    const clockElement = document.getElementById("liveClock");
    if (clockElement) {
        clockElement.textContent = now.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
    }
}

updateDateTimeAndGreeting();
setInterval(updateDateTimeAndGreeting, 1000);

// Animate stat cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .dashboard-card').forEach(card => {
    observer.observe(card);
});

// Animate numbers counting up
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Trigger number animations when cards are visible
const statCards = document.querySelectorAll('.stat-card h3');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const finalValue = parseInt(entry.target.textContent);
            entry.target.textContent = '0';
            animateValue(entry.target, 0, finalValue, 1500);
            entry.target.dataset.animated = 'true';
        }
    });
}, { threshold: 0.5 });

statCards.forEach(card => statObserver.observe(card));

// Initialize Charts
document.addEventListener("DOMContentLoaded", function() {
    // Enhanced Attendance Trend Chart
    const attendanceCanvas = document.getElementById('attendanceChart');
    if (attendanceCanvas) {
        const gradient = attendanceCanvas.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(178,30,75,0.2)');
        gradient.addColorStop(1, 'rgba(178,30,75,0.01)');
        
        new Chart(attendanceCanvas, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                datasets: [{
                    label: 'Attendance Rate',
                    data: [85, 88, 92, 90, 95, 78],
                    borderColor: '#B21E4B',
                    backgroundColor: gradient,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#B21E4B',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointHoverBackgroundColor: '#8e173c',
                    pointHoverBorderColor: '#fff',
                    pointHoverBorderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `Attendance: ${context.raw}%`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            },
                            font: {
                                family: "'Sora', sans-serif",
                                weight: 600
                            },
                            color: '#64748b'
                        },
                        grid: {
                            color: '#f1f5f9',
                            borderColor: '#e2e8f0'
                        }
                    },
                    x: {
                        ticks: {
                            font: {
                                family: "'Sora', sans-serif",
                                weight: 600
                            },
                            color: '#64748b'
                        },
                        grid: {
                            display: false,
                            borderColor: '#e2e8f0'
                        }
                    }
                }
            }
        });
    }
    
    // Enhanced Task Overview Chart
    const taskCanvas = document.getElementById('taskChart');
    if (taskCanvas) {
        new Chart(taskCanvas, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'In Progress', 'Pending', 'Review'],
                datasets: [{
                    data: [42, 28, 18, 12],
                    backgroundColor: [
                        '#10b981',
                        '#f59e0b',
                        '#ef4444',
                        '#8b5cf6'
                    ],
                    borderWidth: 0,
                    hoverOffset: 15,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 2000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            font: {
                                family: "'Sora', sans-serif",
                                weight: 600,
                                size: 12
                            },
                            color: '#1e293b'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} tasks (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    }
});

// Employee Action Functions with SweetAlert2
function editEmployee(id) {
    Swal.fire({
        title: 'Edit Employee',
        text: 'Redirecting to edit page...',
        icon: 'info',
        timer: 1500,
        showConfirmButton: false,
        backdrop: 'rgba(15, 23, 42, 0.8)',
        customClass: {
            popup: 'swal-custom-popup',
            title: 'swal-custom-title'
        }
    }).then(() => {
        window.location.href = `edit-employee.php?id=${id}`;
    });
}

function deleteEmployee(id, name) {
    Swal.fire({
        title: 'Delete Employee?',
        html: `Are you sure you want to delete <strong>${name}</strong>?<br>This action cannot be undone.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
        backdrop: 'rgba(15, 23, 42, 0.8)',
        customClass: {
            popup: 'swal-custom-popup',
            title: 'swal-custom-title',
            confirmButton: 'swal-custom-confirm',
            cancelButton: 'swal-custom-cancel'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Deleted!',
                text: `${name} has been deleted.`,
                icon: 'success',
                timer: 2000,
                showConfirmButton: false,
                backdrop: 'rgba(15, 23, 42, 0.8)'
            }).then(() => {
                window.location.href = `delete-employee.php?id=${id}`;
            });
        }
    });
}

function toggleStatus(id, action) {
    const isActivate = action === 'activate';
    Swal.fire({
        title: `${isActivate ? 'Activate' : 'Deactivate'} Employee?`,
        text: `Are you sure you want to ${action} this employee?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: isActivate ? '#10b981' : '#f59e0b',
        cancelButtonColor: '#64748b',
        confirmButtonText: `Yes, ${action}`,
        cancelButtonText: 'Cancel',
        backdrop: 'rgba(15, 23, 42, 0.8)',
        customClass: {
            popup: 'swal-custom-popup',
            title: 'swal-custom-title',
            confirmButton: 'swal-custom-confirm',
            cancelButton: 'swal-custom-cancel'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = `toggle-status.php?id=${id}&action=${action}`;
        }
    });
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for progress bars
window.addEventListener('load', () => {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 500 + (index * 100));
    });
});

// Custom SweetAlert2 styles
const style = document.createElement('style');
style.textContent = `
    .swal-custom-popup {
        border-radius: 24px !important;
        font-family: 'Sora', sans-serif !important;
    }
    
    .swal-custom-title {
        font-weight: 700 !important;
        font-size: 1.5rem !important;
    }
    
    .swal-custom-confirm,
    .swal-custom-cancel {
        border-radius: 12px !important;
        padding: 12px 32px !important;
        font-weight: 600 !important;
        font-family: 'Sora', sans-serif !important;
        transition: all 0.3s !important;
    }
    
    .swal-custom-confirm:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 8px 24px rgba(0,0,0,0.2) !important;
    }
    
    .swal-custom-cancel:hover {
        transform: translateY(-2px) !important;
    }
`;
document.head.appendChild(style);

// Add ripple effect to buttons
document.querySelectorAll('.btn-add, .btn-action').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn-add, .btn-action {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
