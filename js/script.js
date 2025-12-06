function contact(event) {
    event.preventDefault(); 
    
    const form = event.target.closest('form');
    const messageEl = document.getElementById('form-message');
    
    if (messageEl) {
        messageEl.textContent = 'Message sent! (This is a demo)';
        messageEl.style.color = '#DC2626';
        messageEl.style.textAlign = 'center';
        
        form.reset();
        
        setTimeout(() => {
            messageEl.textContent = '';
        }, 4000);
    } else {
        console.log('Form submitted (demo)');
        form.reset();
    }
}
