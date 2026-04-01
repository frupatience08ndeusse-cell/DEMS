// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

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

// Close sidebar on window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Update time and greeting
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

// Task checkbox toggle
document.querySelectorAll('.task-checkbox').forEach(checkbox => {
    checkbox.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('checked');
        
        const taskItem = this.closest('.task-item');
        if (this.classList.contains('checked')) {
            taskItem.style.opacity = '0.6';
            
            // Show success message
            Swal.fire({
                title: 'Task Completed!',
                text: 'Great job! Keep up the good work.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false,
                toast: true,
                position: 'top-end',
                customClass: {
                    popup: 'swal-toast-popup'
                }
            });
        } else {
            taskItem.style.opacity = '1';
        }
    });
});

// Task item click (expand details)
document.querySelectorAll('.task-item').forEach(item => {
    item.addEventListener('click', function() {
        const checkbox = this.querySelector('.task-checkbox');
        if (!checkbox.classList.contains('checked')) {
            showTaskDetails(this);
        }
    });
});

function showTaskDetails(taskElement) {
    const taskTitle = taskElement.querySelector('.task-title').textContent;
    
    Swal.fire({
        title: taskTitle,
        html: `
            <div style="text-align: left;">
                <p><strong>Description:</strong> Complete the monthly sales report including all regional data and performance metrics.</p>
                <p><strong>Deadline:</strong> Dec 28, 2024</p>
                <p><strong>Priority:</strong> High</p>
                <p><strong>Assigned by:</strong> Sarah Smith (HOD)</p>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Mark as Complete',
        cancelButtonText: 'Close',
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#64748b',
        customClass: {
            popup: 'swal-custom-popup',
            confirmButton: 'swal-custom-confirm',
            cancelButton: 'swal-custom-cancel'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const checkbox = taskElement.querySelector('.task-checkbox');
            checkbox.classList.add('checked');
            taskElement.style.opacity = '0.6';
            
            Swal.fire({
                title: 'Task Completed!',
                text: 'Great job! Keep up the good work.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
}

// Mark Attendance
function markAttendance() {
    Swal.fire({
        title: 'Mark Attendance',
        text: 'Are you ready to clock in for today?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Clock In',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#64748b',
        customClass: {
            popup: 'swal-custom-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            });
            
            Swal.fire({
                title: 'Clocked In Successfully!',
                html: `<p>You clocked in at <strong>${timeString}</strong></p>`,
                icon: 'success',
                timer: 3000,
                showConfirmButton: false
            });
            
            // Update the UI (you would typically make an API call here)
            updateAttendanceDisplay(timeString);
        }
    });
}

function updateAttendanceDisplay(clockInTime) {
    const clockInElement = document.getElementById('clockInTime');
    if (clockInElement) {
        clockInElement.textContent = clockInTime;
    }
}

// Clock Out
function clockOut() {
    Swal.fire({
        title: 'Clock Out',
        text: 'Are you sure you want to clock out?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Clock Out',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        customClass: {
            popup: 'swal-custom-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            });
            
            Swal.fire({
                title: 'Clocked Out Successfully!',
                html: `<p>You clocked out at <strong>${timeString}</strong></p><p>Have a great day!</p>`,
                icon: 'success',
                timer: 3000,
                showConfirmButton: false
            });
        }
    });
}

// Request Leave
function requestLeave() {
    Swal.fire({
        title: 'Request Leave',
        html: `
            <form id="leaveRequestForm" style="text-align: left;">
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Leave Type</label>
                    <select id="leaveType" class="swal2-input" style="width: 100%;">
                        <option value="">Select type...</option>
                        <option value="sick">Sick Leave</option>
                        <option value="annual">Annual Leave</option>
                        <option value="personal">Personal Leave</option>
                        <option value="emergency">Emergency Leave</option>
                    </select>
                </div>
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Start Date</label>
                    <input type="date" id="startDate" class="swal2-input" style="width: 100%;">
                </div>
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">End Date</label>
                    <input type="date" id="endDate" class="swal2-input" style="width: 100%;">
                </div>
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Reason</label>
                    <textarea id="leaveReason" class="swal2-textarea" style="width: 100%; min-height: 80px;" placeholder="Enter reason for leave..."></textarea>
                </div>
            </form>
        `,
        showCancelButton: true,
        confirmButtonText: 'Submit Request',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#6366f1',
        cancelButtonColor: '#64748b',
        width: '600px',
        customClass: {
            popup: 'swal-custom-popup'
        },
        preConfirm: () => {
            const leaveType = document.getElementById('leaveType').value;
            const startDate = document.getElementById('startDate').value;
            const endDate = document.getElementById('endDate').value;
            const reason = document.getElementById('leaveReason').value;
            
            if (!leaveType || !startDate || !endDate || !reason) {
                Swal.showValidationMessage('Please fill in all fields');
                return false;
            }
            
            return { leaveType, startDate, endDate, reason };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Leave Request Submitted!',
                text: 'Your leave request has been submitted for approval.',
                icon: 'success',
                timer: 3000,
                showConfirmButton: false
            });
        }
    });
}

// Upload Document
function uploadDocument() {
    Swal.fire({
        title: 'Upload Document',
        html: `
            <div style="text-align: left;">
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Document Title</label>
                    <input type="text" id="docTitle" class="swal2-input" style="width: 100%;" placeholder="Enter document title">
                </div>
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Category</label>
                    <select id="docCategory" class="swal2-input" style="width: 100%;">
                        <option value="">Select category...</option>
                        <option value="report">Report</option>
                        <option value="presentation">Presentation</option>
                        <option value="document">Document</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div style="margin-bottom: 1rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Choose File</label>
                    <input type="file" id="docFile" class="swal2-file" style="width: 100%;">
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Upload',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#6366f1',
        cancelButtonColor: '#64748b',
        width: '500px',
        customClass: {
            popup: 'swal-custom-popup'
        },
        preConfirm: () => {
            const title = document.getElementById('docTitle').value;
            const category = document.getElementById('docCategory').value;
            const file = document.getElementById('docFile').files[0];
            
            if (!title || !category || !file) {
                Swal.showValidationMessage('Please fill in all fields and select a file');
                return false;
            }
            
            return { title, category, file };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Document Uploaded!',
                text: 'Your document has been uploaded successfully.',
                icon: 'success',
                timer: 3000,
                showConfirmButton: false
            });
        }
    });
}

// Document card click
document.querySelectorAll('.document-card').forEach(card => {
    card.addEventListener('click', function() {
        const docName = this.querySelector('h6').textContent;
        
        Swal.fire({
            title: docName,
            html: `
                <div style="text-align: left;">
                    <p><strong>Type:</strong> PDF Document</p>
                    <p><strong>Size:</strong> 2.5 MB</p>
                    <p><strong>Uploaded:</strong> Dec 15, 2024</p>
                    <p><strong>Category:</strong> Reports</p>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Download',
            cancelButtonText: 'Close',
            confirmButtonColor: '#6366f1',
            cancelButtonColor: '#64748b',
            customClass: {
                popup: 'swal-custom-popup'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: 'Downloading...',
                    text: 'Your document is being downloaded.',
                    icon: 'info',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    });
});

// Animate stats on load
window.addEventListener('load', () => {
    const statNumbers = document.querySelectorAll('.stat-box-content h3');
    statNumbers.forEach((stat, index) => {
        const finalValue = parseInt(stat.textContent);
        stat.textContent = '0';
        
        setTimeout(() => {
            animateValue(stat, 0, finalValue, 1000);
        }, 300 + (index * 100));
    });
});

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

// Custom SweetAlert2 styles
const style = document.createElement('style');
style.textContent = `
    .swal-custom-popup {
        border-radius: 20px !important;
        font-family: 'DM Sans', sans-serif !important;
    }
    
    .swal-toast-popup {
        border-radius: 12px !important;
    }
    
    .swal-custom-confirm,
    .swal-custom-cancel {
        border-radius: 10px !important;
        padding: 12px 28px !important;
        font-weight: 600 !important;
        font-family: 'DM Sans', sans-serif !important;
        transition: all 0.3s !important;
    }
    
    .swal-custom-confirm:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 6px 20px rgba(0,0,0,0.2) !important;
    }
    
    .swal2-input,
    .swal2-textarea,
    .swal2-file {
        border: 2px solid #f1f5f9 !important;
        border-radius: 10px !important;
        font-family: 'DM Sans', sans-serif !important;
        margin: 0 !important;
    }
    
    .swal2-input:focus,
    .swal2-textarea:focus {
        border-color: #6366f1 !important;
        box-shadow: 0 0 0 4px rgba(99,102,241,0.1) !important;
    }
`;
document.head.appendChild(style);

// Smooth scroll for anchor links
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
