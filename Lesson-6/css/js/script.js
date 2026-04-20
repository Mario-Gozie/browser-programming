// State variable for theme
let isDark = false;

// DOM elements
const themeToggle = document.getElementById('themeToggle');
const lastUpdatedSpan = document.getElementById('lastUpdated');
const loadDataBtn = document.getElementById('loadDataBtn');
const dataDisplay = document.getElementById('dataDisplay');

// ============================================
// THEME MANAGEMENT FUNCTIONS
// ============================================

// Function to set theme
function setTheme(darkMode) {
    if (darkMode) {
        document.body.classList.add('dark');
        isDark = true;
        localStorage.setItem('portfolio_theme', 'dark');
    } else {
        document.body.classList.remove('dark');
        isDark = false;
        localStorage.setItem('portfolio_theme', 'light');
    }
}

// Function to toggle theme
function toggleTheme() {
    setTheme(!isDark);
}

// Function to update last updated date
function updateLastUpdated() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    lastUpdatedSpan.textContent = `Last updated: ${formattedDate}`;
}

// Function to load saved theme from localStorage
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('portfolio_theme');
    
    if (savedTheme === 'dark') {
        setTheme(true);
    } else if (savedTheme === 'light') {
        setTheme(false);
    } else {
        // Default theme (light mode)
        setTheme(false);
    }
}

// ============================================
// EXTERNAL DATA API FUNCTIONS
// ============================================

/*
COMMENTS ABOUT ASYNC/AWAIT, RESPONSE.OK, AND TRY/CATCH:

1. Why do we use async/await?
   async/await makes asynchronous code look and behave more like synchronous code.
   It allows us to write promise-based code without chaining .then() methods,
   making it much easier to read, understand, and debug. The 'async' keyword
   declares an asynchronous function that returns a Promise, and 'await' pauses
   the function execution until the Promise resolves, without blocking other
   operations in the browser.

2. Why do we check response.ok?
   response.ok checks if the HTTP request was successful (status code 200-299).
   Even if the server responds, the request might fail (e.g., 404 Not Found,
   500 Internal Server Error). Checking response.ok ensures we only process
   valid responses and can handle errors appropriately. Without this check,
   we might try to parse an error response as JSON, causing further issues.

3. Why do we use try/catch?
   try/catch is used for error handling in JavaScript. Network requests can
   fail for many reasons: no internet connection, server down, CORS issues,
   or invalid URLs. Without try/catch, these errors would crash our application.
   try/catch allows us to gracefully handle these errors and display user-friendly
   messages instead of breaking the functionality.
*/

// Async function to fetch user data from API
async function fetchUserData() {
    // Show loading message while fetching
    dataDisplay.innerHTML = '<div class="loading-message">Loading...</div>';
    
    try {
        // Using fetch() to get data from the API
        // await pauses execution until the fetch Promise resolves
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        // Check if the response was successful (status 200-299)
        // Without this check, we might process an error response as valid data
        if (!response.ok) {
            // Throw an error with the HTTP status code if response is not ok
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Convert the response to JSON format
        // await is used again because response.json() also returns a Promise
        const userData = await response.json();
        
        // Display the fetched data on the page
        displayUserData(userData);
        
    } catch (error) {
        // Catch and handle any errors that occur during the fetch process
        // This includes network errors, invalid responses, or any other exceptions
        console.error('Error fetching data:', error);
        dataDisplay.innerHTML = '<div class="error-message">Error loading data</div>';
    }
}

// Function to display user data in the DOM
function displayUserData(user) {
    // Create HTML structure to display the user data
    const dataHTML = `
        <div class="data-card">
            <h3>User Information</h3>
            <div class="data-item">
                <span class="data-label">Name:</span>
                <span class="data-value">${user.name}</span>
            </div>
            <div class="data-item">
                <span class="data-label">Email:</span>
                <span class="data-value">${user.email}</span>
            </div>
            <div class="data-item">
                <span class="data-label">Company Name:</span>
                <span class="data-value">${user.company.name}</span>
            </div>
        </div>
    `;
    
    // Update the DOM with the fetched data
    dataDisplay.innerHTML = dataHTML;
}

// ============================================
// EVENT LISTENERS AND INITIALIZATION
// ============================================

// Event listener for theme toggle button
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Event listener for load data button
if (loadDataBtn) {
    loadDataBtn.addEventListener('click', fetchUserData);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadSavedTheme();
    updateLastUpdated();
});