// Get elements
const searchBtn = document.getElementById('searchBtn');
const usernameInput = document.getElementById('usernameInput');
const profileSection = document.getElementById('profileSection');

// When search button clicked
searchBtn.addEventListener('click', function() {
    const username = usernameInput.value;
    
    // Check if username is empty
    if (username === '') {
        alert('Please enter a username');
        return;
    }
    
    // Update username display
    document.getElementById('userLogin').textContent = '@' + username;
    
    // Show profile 
    profileSection.style.display = 'block';
    
    // anime.js fade-in
    anime({
        targets: '#profileSection',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutQuad'
    });
});