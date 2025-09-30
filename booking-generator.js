/**
 * Heritage Travel Assistant - Booking ID Generator
 * This script handles the generation of unique booking IDs and manages booking data
 */

// Booking types and their prefixes
const BOOKING_TYPES = {
    HERITAGE: 'HER',
    TRAVEL_TRAIN: 'TRN',
    TRAVEL_FLIGHT: 'FLT',
    TRAVEL_BUS: 'BUS',
    TRAVEL_LOCAL: 'LOC',
    ENTERTAINMENT_MOVIE: 'MOV',
    ENTERTAINMENT_CONCERT: 'CON',
    ENTERTAINMENT_SPORTS: 'SPT',
    ENTERTAINMENT_THEME: 'THM',
    ENTERTAINMENT_CULTURAL: 'CUL'
};

// Store for bookings (in a real app, this would be a database)
let bookingsStore = [];

/**
 * Generate a unique booking ID based on type, destination, and date
 * @param {string} type - Booking type from BOOKING_TYPES
 * @param {string} destination - Short code for destination (3-4 chars)
 * @param {Date} date - Date of booking
 * @returns {string} - Unique booking ID
 */
function generateBookingId(type, destination, date) {
    // Validate inputs
    if (!BOOKING_TYPES[type]) {
        throw new Error(`Invalid booking type: ${type}`);
    }
    
    if (!destination || destination.length < 2) {
        throw new Error('Destination code is required');
    }
    
    if (!(date instanceof Date) || isNaN(date)) {
        date = new Date();
    }
    
    // Format date as YYMMDD
    const year = date.getFullYear().toString().slice(2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const dateStr = `${year}${month}${day}`;
    
    // Generate random sequence (4 digits)
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    
    // Create destination code (max 4 chars)
    const destCode = destination.substring(0, 4).toUpperCase();
    
    // Combine all parts to create the booking ID
    const bookingId = `${BOOKING_TYPES[type]}-${dateStr}-${destCode}-${randomSeq}`;
    
    return bookingId;
}

/**
 * Create a new booking and store it
 * @param {Object} bookingData - Booking information
 * @returns {Object} - Created booking with ID
 */
function createBooking(bookingData) {
    // Validate required fields
    if (!bookingData.type || !bookingData.destination) {
        throw new Error('Booking type and destination are required');
    }
    
    // Generate booking ID
    const bookingId = generateBookingId(
        bookingData.type,
        bookingData.destination,
        bookingData.date ? new Date(bookingData.date) : new Date()
    );
    
    // Create booking object with timestamp
    const booking = {
        id: bookingId,
        ...bookingData,
        createdAt: new Date().toISOString(),
        status: bookingData.status || 'CONFIRMED'
    };
    
    // Store booking (in a real app, save to database)
    bookingsStore.push(booking);
    
    // Save to localStorage if available (browser environment)
    if (typeof localStorage !== 'undefined') {
        try {
            const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            existingBookings.push(booking);
            localStorage.setItem('bookings', JSON.stringify(existingBookings));
        } catch (error) {
            console.error('Failed to save booking to localStorage:', error);
        }
    }
    
    return booking;
}

/**
 * Get booking by ID
 * @param {string} bookingId - Booking ID to find
 * @returns {Object|null} - Booking object or null if not found
 */
function getBookingById(bookingId) {
    // First check in-memory store
    const booking = bookingsStore.find(b => b.id === bookingId);
    if (booking) return booking;
    
    // Then check localStorage if available
    if (typeof localStorage !== 'undefined') {
        try {
            const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            return storedBookings.find(b => b.id === bookingId) || null;
        } catch (error) {
            console.error('Failed to retrieve bookings from localStorage:', error);
        }
    }
    
    return null;
}

/**
 * Generate QR code URL for a booking
 * @param {string} bookingId - Booking ID
 * @returns {string} - URL for QR code image
 */
function generateQRCodeUrl(bookingId) {
    // Using a free QR code generation API
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(bookingId)}`;
}

/**
 * Process a new booking from form data
 * @param {HTMLFormElement} form - The booking form element
 * @returns {Object} - Created booking with ID and QR code URL
 */
function processBookingForm(form) {
    // Extract form data
    const formData = new FormData(form);
    const bookingData = {
        type: formData.get('booking-type'),
        destination: formData.get('destination'),
        date: formData.get('date'),
        visitors: {
            adults: parseInt(formData.get('adults') || '0', 10),
            children: parseInt(formData.get('children') || '0', 10),
            seniors: parseInt(formData.get('seniors') || '0', 10)
        },
        amount: formData.get('amount'),
        currency: formData.get('currency') || 'INR',
        customerName: formData.get('customer-name'),
        customerEmail: formData.get('customer-email'),
        customerPhone: formData.get('customer-phone'),
        additionalServices: formData.getAll('additional-services'),
        notes: formData.get('notes')
    };
    
    // Create booking
    const booking = createBooking(bookingData);
    
    // Generate QR code
    booking.qrCodeUrl = generateQRCodeUrl(booking.id);
    
    return booking;
}

/**
 * Initialize booking form handlers
 */
function initBookingForms() {
    // Find all booking forms on the page
    const bookingForms = document.querySelectorAll('.booking-form');
    
    bookingForms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            try {
                // Process the form
                const booking = processBookingForm(this);
                
                // Redirect to confirmation page with booking ID
                window.location.href = `booking-confirmation.html?id=${encodeURIComponent(booking.id)}`;
            } catch (error) {
                console.error('Booking error:', error);
                alert(`Booking failed: ${error.message}`);
            }
        });
    });
}

/**
 * Load booking details on confirmation page
 */
function loadBookingConfirmation() {
    // Check if we're on the confirmation page
    if (!window.location.pathname.includes('booking-confirmation')) {
        return;
    }
    
    // Get booking ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const bookingId = urlParams.get('id');
    
    if (!bookingId) {
        console.error('No booking ID provided');
        document.querySelector('.confirmation-container').innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                <h2>Booking Not Found</h2>
                <p>We couldn't find your booking. Please check your booking reference or contact customer support.</p>
                <a href="index.html" class="btn btn-primary">Return to Home</a>
            </div>
        `;
        return;
    }
    
    // Get booking details
    const booking = getBookingById(bookingId);
    
    if (!booking) {
        // For demo purposes, create a sample booking if not found
        const demoBooking = createDemoBooking(bookingId);
        displayBookingDetails(demoBooking);
    } else {
        // Display real booking details
        displayBookingDetails(booking);
    }
}

/**
 * Create a demo booking for preview purposes
 * @param {string} bookingId - Booking ID
 * @returns {Object} - Demo booking object
 */
function createDemoBooking(bookingId) {
    return {
        id: bookingId || 'HER-231105-TAJM-8754',
        type: 'HERITAGE',
        destination: 'Taj Mahal, Agra',
        date: '2023-11-15',
        timeSlot: '10:00 AM - 12:00 PM',
        visitors: {
            adults: 2,
            children: 1,
            seniors: 0
        },
        services: ['Guide (English)'],
        amount: '3,500',
        currency: 'INR',
        customerName: 'Demo User',
        customerEmail: 'demo@example.com',
        customerPhone: '+91 98765 43210',
        status: 'CONFIRMED',
        paymentMethod: 'Credit Card',
        qrCodeUrl: generateQRCodeUrl(bookingId || 'HER-231105-TAJM-8754')
    };
}

/**
 * Display booking details on confirmation page
 * @param {Object} booking - Booking object
 */
function displayBookingDetails(booking) {
    // Update booking ID
    document.querySelector('.booking-id p').textContent = booking.id;
    
    // Update QR code
    const qrCodeImg = document.querySelector('.qr-code img');
    qrCodeImg.src = booking.qrCodeUrl;
    qrCodeImg.alt = `Booking QR Code: ${booking.id}`;
    
    // Update booking details
    const detailsContainer = document.querySelector('.booking-details');
    const detailRows = detailsContainer.querySelectorAll('.detail-row');
    
    // Map booking data to detail rows
    const detailsMap = {
        'Booking Type': getBookingTypeLabel(booking.type),
        'Destination': booking.destination,
        'Date of Visit': formatDate(booking.date),
        'Time Slot': booking.timeSlot || 'Full Day',
        'Number of Visitors': formatVisitors(booking.visitors),
        'Guide Service': booking.services?.includes('Guide') ? 'Yes (English Speaking)' : 'No',
        'Total Amount': `${booking.currency} ${booking.amount}`
    };
    
    // Update each detail row
    detailRows.forEach(row => {
        const label = row.querySelector('.detail-label').textContent.trim();
        const valueElement = row.querySelector('.detail-value');
        
        if (detailsMap[label]) {
            valueElement.textContent = detailsMap[label];
        }
    });
    
    // Update payment status
    const paymentStatus = document.querySelector('.payment-status');
    if (booking.status === 'CONFIRMED') {
        paymentStatus.classList.add('success');
        paymentStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>Payment Successful</span>';
    } else if (booking.status === 'PENDING') {
        paymentStatus.classList.remove('success');
        paymentStatus.classList.add('pending');
        paymentStatus.innerHTML = '<i class="fas fa-clock"></i><span>Payment Pending</span>';
    }
}

/**
 * Get human-readable booking type label
 * @param {string} type - Booking type code
 * @returns {string} - Human-readable label
 */
function getBookingTypeLabel(type) {
    const typeLabels = {
        'HERITAGE': 'Heritage Site Visit',
        'TRAVEL_TRAIN': 'Train Ticket',
        'TRAVEL_FLIGHT': 'Flight Ticket',
        'TRAVEL_BUS': 'Bus Ticket',
        'TRAVEL_LOCAL': 'Local Transport',
        'ENTERTAINMENT_MOVIE': 'Movie Ticket',
        'ENTERTAINMENT_CONCERT': 'Concert Ticket',
        'ENTERTAINMENT_SPORTS': 'Sports Event',
        'ENTERTAINMENT_THEME': 'Theme Park',
        'ENTERTAINMENT_CULTURAL': 'Cultural Event'
    };
    
    return typeLabels[type] || type;
}

/**
 * Format date for display
 * @param {string} dateStr - Date string
 * @returns {string} - Formatted date
 */
function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Format visitors for display
 * @param {Object} visitors - Visitors object
 * @returns {string} - Formatted visitors string
 */
function formatVisitors(visitors) {
    if (!visitors) return 'N/A';
    
    const parts = [];
    if (visitors.adults) parts.push(`${visitors.adults} Adult${visitors.adults > 1 ? 's' : ''}`);
    if (visitors.children) parts.push(`${visitors.children} Child${visitors.children > 1 ? 'ren' : ''}`);
    if (visitors.seniors) parts.push(`${visitors.seniors} Senior${visitors.seniors > 1 ? 's' : ''}`);
    
    return parts.join(', ') || 'None';
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize booking forms on all pages
    initBookingForms();
    
    // Load booking confirmation if on confirmation page
    loadBookingConfirmation();
});

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateBookingId,
        createBooking,
        getBookingById,
        generateQRCodeUrl
    };
}