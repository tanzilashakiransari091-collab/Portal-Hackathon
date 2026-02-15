function setRole(role, btn) {
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.role-btn');
    buttons.forEach(b => b.classList.remove('active'));

    // Add active class to clicked button
    btn.classList.add('active');

    // Change form action based on role
    const form = document.querySelector('form');
    if (role === 'admin') {
        form.action = 'admin.html';
    } else {
        form.action = 'dashboard.html';
    }
    console.log("Selected Role:", role);
}
