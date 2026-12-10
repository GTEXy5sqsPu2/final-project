function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.display === 'none') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}

function parseMarkdown(event) {
    console.log(event.target.tagName, event.target.innerText);
}

document.addEventListener('input', (event) => {
    switch (event.inputType) {
        case 'insertLineBreak':
            parseMarkdown(event);
            break;
    }
});