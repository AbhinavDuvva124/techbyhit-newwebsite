// ===== RAZORPAY PAYMENT INTEGRATION =====

// Razorpay Configuration
const RAZORPAY_CONFIG = {
    key: 'YOUR_RAZORPAY_KEY_ID', // Replace with your actual key
    currency: 'INR',
    name: 'TechbyHIT Digital Marketing Agency',
    description: 'Digital Marketing Services',
    theme: {
        color: '#0F1B37'
    }
};

// Service Packages with Pricing
const SERVICE_PACKAGES = {
    starter: {
        name: 'Starter Package',
        price: 15000,
        features: [
            'Basic SEO Optimization',
            'Social Media Setup',
            'Monthly Analytics Report',
            'Email Support'
        ]
    },
    growth: {
        name: 'Growth Package',
        price: 35000,
        features: [
            'Advanced SEO Strategy',
            'Social Media Management',
            'PPC Campaign Setup',
            'Weekly Analytics',
            'Priority Support'
        ]
    },
    enterprise: {
        name: 'Enterprise Solution',
        price: 75000,
        features: [
            'Full Digital Marketing Suite',
            'Dedicated Account Manager',
            'Custom Strategy Development',
            'Daily Performance Monitoring',
            '24/7 Support'
        ]
    }
};

// Initialize Payment System
document.addEventListener('DOMContentLoaded', function() {
    initPaymentButtons();
    initServiceSelection();
    initPaymentForm();
});

// Initialize Payment Buttons
function initPaymentButtons() {
    // Package selection buttons
    document.querySelectorAll('.package-select').forEach(button => {
        button.addEventListener('click', function() {
            const packageId = this.getAttribute('data-package');
            selectPackage(packageId);
        });
    });
    
    // Quick payment buttons
    document.querySelectorAll('.quick-pay').forEach(button => {
        button.addEventListener('click', function() {
            const amount = parseInt(this.getAttribute('data-amount'));
            const service = this.getAttribute('data-service');
            initiateQuickPayment(amount, service);
        });
    });
}

// Initialize Service Selection
function initServiceSelection() {
    const serviceSelect = document.getElementById('serviceSelect');
    const amountInput = document.getElementById('paymentAmount');
    const packageInfo = document.getElementById('packageInfo');
    
    if (serviceSelect && amountInput && packageInfo) {
        serviceSelect.addEventListener('change', function() {
            const selectedPackage = this.value;
            
            if (SERVICE_PACKAGES[selectedPackage]) {
                const packageData = SERVICE_PACKAGES[selectedPackage];
                
                // Update amount
                amountInput.value = packageData.price;
                
                // Update package info
                let featuresHTML = '<h4>Package Includes:</h4><ul>';
                packageData.features.forEach(feature => {
                    featuresHTML += `<li>${feature}</li>`;
                });
                featuresHTML += '</ul>';
                
                packageInfo.innerHTML = featuresHTML;
            }
        });
    }
}

// Initialize Payment Form
function initPaymentForm() {
    const paymentForm = document.getElementById('paymentForm');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const amount = parseFloat(document.getElementById('paymentAmount').value);
            const service = document.getElementById('serviceSelect').value;
            const customerName = document.getElementById('customerName').value.trim();
            const customerEmail = document.getElementById('customerEmail').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();
            
            if (!validatePaymentForm(amount, customerName, customerEmail, customerPhone)) {
                return;
            }
            
            initiatePayment(amount, service, customerName, customerEmail, customerPhone);
        });
    }
}

// Select Package
function selectPackage(packageId) {
    if (!SERVICE_PACKAGES[packageId]) {
        showPaymentMessage('Invalid package selected', 'error');
        return;
    }
    
    const packageData = SERVICE_PACKAGES[packageId];
    
    // Update UI to show selected package
    document.querySelectorAll('.package-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`[data-package="${packageId}"]`).closest('.package-card');
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Scroll to payment form
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill form
        const serviceSelect = document.getElementById('serviceSelect');
        if (serviceSelect) {
            serviceSelect.value = packageId;
            
            // Trigger change event
            const event = new Event('change');
            serviceSelect.dispatchEvent(event);
        }
    }
    
    showPaymentMessage(`Selected: ${packageData.name} - ₹${packageData.price.toLocaleString()}`, 'success');
}

// Validate Payment Form
function validatePaymentForm(amount, name, email, phone) {
    if (!amount || amount < 100) {
        showPaymentMessage('Please enter a valid amount (minimum ₹100)', 'error');
        return false;
    }
    
    if (!name || name.length < 2) {
        showPaymentMessage('Please enter your full name', 'error');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showPaymentMessage('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!phone || !isValidPhone(phone)) {
        showPaymentMessage('Please enter a valid phone number', 'error');
        return false;
    }
    
    return true;
}

// Email Validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone Validation
function isValidPhone(phone) {
    const re = /^[\+]?[1-9][\d]{9,14}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Initiate Quick Payment
function initiateQuickPayment(amount, serviceName) {
    const customerName = prompt('Enter your name:');
    if (!customerName) return;
    
    const customerEmail = prompt('Enter your email:');
    if (!customerEmail || !isValidEmail(customerEmail)) {
        showPaymentMessage('Please enter a valid email', 'error');
        return;
    }
    
    const customerPhone = prompt('Enter your phone number:');
    if (!customerPhone || !isValidPhone(customerPhone)) {
        showPaymentMessage('Please enter a valid phone number', 'error');
        return;
    }
    
    initiatePayment(amount, serviceName, customerName, customerEmail, customerPhone);
}

// Main Payment Function
function initiatePayment(amount, service, customerName, customerEmail, customerPhone) {
    // Generate unique order ID
    const orderId = 'order_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // Create Razorpay options
    const options = {
        key: RAZORPAY_CONFIG.key,
        amount: amount * 100, // Amount in paise
        currency: RAZORPAY_CONFIG.currency,
        name: RAZORPAY_CONFIG.name,
        description: `Payment for ${service}`,
        order_id: null, // Will be set by server
        handler: function(response) {
            // Payment successful
            handlePaymentSuccess(response, amount, service, customerName, customerEmail, customerPhone);
        },
        prefill: {
            name: customerName,
            email: customerEmail,
            contact: customerPhone
        },
        notes: {
            service: service,
            customer_name: customerName,
            customer_email: customerEmail
        },
        theme: RAZORPAY_CONFIG.theme,
        modal: {
            ondismiss: function() {
                showPaymentMessage('Payment cancelled by user', 'warning');
            }
        }
    };
    
    // In production, you should create an order on your server first
    // For demo purposes, we'll use a direct checkout
    
    // Show loading
    showPaymentMessage('Processing payment...', 'info');
    
    // Create Razorpay instance
    const razorpay = new Razorpay(options);
    
    // Open checkout
    razorpay.open();
    
    // Fallback for if Razorpay script fails to load
    setTimeout(() => {
        if (typeof Razorpay === 'undefined') {
            showPaymentMessage('Payment gateway not available. Please try again later.', 'error');
        }
    }, 1000);
}

// Handle Successful Payment
function handlePaymentSuccess(response, amount, service, customerName, customerEmail, customerPhone) {
    console.log('Payment Success:', response);
    
    // Generate receipt
    const receiptId = 'RCPT_' + Date.now();
    const paymentDate = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata'
    });
    
    // Save payment record (in production, send to server)
    const paymentRecord = {
        receiptId: receiptId,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpayOrderId: response.razorpay_order_id,
        razorpaySignature: response.razorpay_signature,
        amount: amount,
        service: service,
        customerName: customerName,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        timestamp: new Date().toISOString(),
        status: 'completed'
    };
    
    // Save to localStorage for demo (in production, save to database)
    savePaymentRecord(paymentRecord);
    
    // Show success message and receipt
    showReceipt(paymentRecord);
    
    // Send confirmation email (simulated)
    sendConfirmationEmail(paymentRecord);
    
    // Update dashboard stats
    updatePaymentStats(amount);
}

// Save Payment Record
function savePaymentRecord(paymentRecord) {
    try {
        // Get existing payments
        const payments = JSON.parse(localStorage.getItem('techbyhit_payments') || '[]');
        
        // Add new payment
        payments.push(paymentRecord);
        
        // Save back to localStorage
        localStorage.setItem('techbyhit_payments', JSON.stringify(payments));
        
        // Update admin dashboard if open
        if (typeof updateDashboardData === 'function') {
            updateDashboardData();
        }
        
        console.log('Payment record saved:', paymentRecord.receiptId);
    } catch (error) {
        console.error('Error saving payment record:', error);
    }
}

// Show Payment Receipt
function showReceipt(paymentRecord) {
    const receiptHTML = `
        <div class="receipt-modal">
            <div class="receipt-content">
                <div class="receipt-header">
                    <h3><i class="fas fa-check-circle"></i> Payment Successful!</h3>
                    <p>Thank you for your payment</p>
                </div>
                
                <div class="receipt-body">
                    <div class="receipt-info">
                        <div class="info-row">
                            <span>Receipt ID:</span>
                            <strong>${paymentRecord.receiptId}</strong>
                        </div>
                        <div class="info-row">
                            <span>Transaction ID:</span>
                            <span>${paymentRecord.razorpayPaymentId}</span>
                        </div>
                        <div class="info-row">
                            <span>Date & Time:</span>
                            <span>${new Date(paymentRecord.timestamp).toLocaleString('en-IN')}</span>
                        </div>
                        <div class="info-row">
                            <span>Service:</span>
                            <span>${paymentRecord.service}</span>
                        </div>
                        <div class="info-row">
                            <span>Amount Paid:</span>
                            <strong class="amount">₹${paymentRecord.amount.toLocaleString()}</strong>
                        </div>
                        <div class="info-row">
                            <span>Customer Name:</span>
                            <span>${paymentRecord.customerName}</span>
                        </div>
                        <div class="info-row">
                            <span>Customer Email:</span>
                            <span>${paymentRecord.customerEmail}</span>
                        </div>
                    </div>
                    
                    <div class="receipt-actions">
                        <button onclick="printReceipt('${paymentRecord.receiptId}')" class="btn-print">
                            <i class="fas fa-print"></i> Print Receipt
                        </button>
                        <button onclick="downloadReceipt('${paymentRecord.receiptId}')" class="btn-download">
                            <i class="fas fa-download"></i> Download
                        </button>
                        <button onclick="closeReceipt()" class="btn-close">
                            Close
                        </button>
                    </div>
                    
                    <div class="receipt-footer">
                        <p><i class="fas fa-info-circle"></i> A confirmation email has been sent to ${paymentRecord.customerEmail}</p>
                        <p><i class="fas fa-headset"></i> For any queries, contact support: +91 7719606181</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Create and show receipt modal
    const receiptContainer = document.createElement('div');
    receiptContainer.id = 'receiptModal';
    receiptContainer.innerHTML = receiptHTML;
    
    // Add styles
    const styles = document.createElement('style');
    styles.textContent = `
        #receiptModal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        
        .receipt-content {
            background-color: white;
            border-radius: 10px;
            width: 90%;
            max-width: 500px;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }
        
        .receipt-header {
            background: linear-gradient(135deg, #0F1B37 0%, #1A2B4D 100%);
            color: white;
            padding: 2rem;
            border-radius: 10px 10px 0 0;
            text-align: center;
        }
        
        .receipt-header h3 {
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
        }
        
        .receipt-body {
            padding: 2rem;
        }
        
        .info-row {
            display: flex;
            justify-content: space-between;
            padding: 0.75rem 0;
            border-bottom: 1px solid #E9ECEF;
        }
        
        .info-row:last-child {
            border-bottom: none;
        }
        
        .amount {
            color: #28A745;
            font-size: 1.2rem;
        }
        
        .receipt-actions {
            display: flex;
            gap: 1rem;
            margin: 2rem 0;
            flex-wrap: wrap;
        }
        
        .receipt-actions button {
            flex: 1;
            padding: 0.75rem;
            border-radius: 5px;
            border: none;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            min-width: 120px;
        }
        
        .btn-print {
            background-color: #0F1B37;
            color: white;
        }
        
        .btn-download {
            background-color: #00AEEF;
            color: white;
        }
        
        .btn-close {
            background-color: #6C757D;
            color: white;
        }
        
        .receipt-actions button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        
        .receipt-footer {
            background-color: #F8F9FA;
            padding: 1rem;
            border-radius: 5px;
            font-size: 0.9rem;
            color: #6C757D;
        }
        
        .receipt-footer p {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
        }
    `;
    
    document.head.appendChild(styles);
    document.body.appendChild(receiptContainer);
}

// Print Receipt
function printReceipt(receiptId) {
    const printContent = document.querySelector('.receipt-content').innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    
    // Re-initialize receipt modal
    const payments = JSON.parse(localStorage.getItem('techbyhit_payments') || '[]');
    const paymentRecord = payments.find(p => p.receiptId === receiptId);
    
    if (paymentRecord) {
        showReceipt(paymentRecord);
    }
}

// Download Receipt
function downloadReceipt(receiptId) {
    const payments = JSON.parse(localStorage.getItem('techbyhit_payments') || '[]');
    const paymentRecord = payments.find(p => p.receiptId === receiptId);
    
    if (!paymentRecord) return;
    
    const receiptText = `
        TECHBYHIT DIGITAL MARKETING AGENCY
        ===================================
        
        RECEIPT: ${paymentRecord.receiptId}
        Date: ${new Date(paymentRecord.timestamp).toLocaleString('en-IN')}
        
        Transaction Details:
        -------------------
        Transaction ID: ${paymentRecord.razorpayPaymentId}
        Service: ${paymentRecord.service}
        Amount: ₹${paymentRecord.amount.toLocaleString()}
        Status: ${paymentRecord.status}
        
        Customer Details:
        -----------------
        Name: ${paymentRecord.customerName}
        Email: ${paymentRecord.customerEmail}
        Phone: ${paymentRecord.customerPhone}
        
        -----------------------------------
        Thank you for your business!
        
        For queries, contact:
        Phone: +91 7719606181
        Email: contact@techbyhit.com
        Website: https://techbyhit.com
    `;
    
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${receiptId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Close Receipt
function closeReceipt() {
    const receiptModal = document.getElementById('receiptModal');
    if (receiptModal) {
        receiptModal.remove();
    }
}

// Send Confirmation Email (Simulated)
function sendConfirmationEmail(paymentRecord) {
    // In production, this would call your server to send an actual email
    console.log('Sending confirmation email to:', paymentRecord.customerEmail);
    
    // Simulate API call
    setTimeout(() => {
        console.log('Confirmation email sent successfully');
    }, 1000);
}

// Update Payment Stats
function updatePaymentStats(amount) {
    // Update dashboard stats if available
    const stats = JSON.parse(localStorage.getItem('payment_stats') || '{"totalRevenue": 0, "totalTransactions": 0}');
    
    stats.totalRevenue += amount;
    stats.totalTransactions += 1;
    
    localStorage.setItem('payment_stats', JSON.stringify(stats));
    
    // Trigger UI update if on admin dashboard
    if (typeof updateDashboardData === 'function') {
        updateDashboardData();
    }
}

// Show Payment Message
function showPaymentMessage(message, type = 'info') {
    // Remove existing message
    const existingMessage = document.querySelector('.payment-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `payment-message payment-${type}`;
    messageDiv.textContent = message;
    
    // Style message
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${getMessageColor(type)};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
    
    // Add animations if not present
    if (!document.querySelector('#payment-message-styles')) {
        const styles = document.createElement('style');
        styles.id = 'payment-message-styles';
        styles.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(styles);
    }
}

function getMessageColor(type) {
    switch(type) {
        case 'success': return '#28A745';
        case 'error': return '#DC3545';
        case 'warning': return '#FFC107';
        case 'info': return '#0F1B37';
        default: return '#0F1B37';
    }
}

// Get Payment History
function getPaymentHistory() {
    try {
        return JSON.parse(localStorage.getItem('techbyhit_payments') || '[]');
    } catch (error) {
        console.error('Error reading payment history:', error);
        return [];
    }
}

// Get Payment Statistics
function getPaymentStatistics() {
    const payments = getPaymentHistory();
    
    const stats = {
        totalRevenue: 0,
        totalTransactions: payments.length,
        successfulTransactions: payments.filter(p => p.status === 'completed').length,
        failedTransactions: payments.filter(p => p.status === 'failed').length,
        averageTransaction: 0
    };
    
    payments.forEach(payment => {
        if (payment.status === 'completed') {
            stats.totalRevenue += payment.amount;
        }
    });
    
    if (stats.successfulTransactions > 0) {
        stats.averageTransaction = stats.totalRevenue / stats.successfulTransactions;
    }
    
    return stats;
}

// Initialize when Razorpay script is loaded
if (typeof Razorpay === 'undefined') {
    // Load Razorpay script dynamically
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = function() {
        console.log('Razorpay SDK loaded');
    };
    script.onerror = function() {
        console.error('Failed to load Razorpay SDK');
        showPaymentMessage('Payment system temporarily unavailable', 'error');
    };
    document.head.appendChild(script);
}