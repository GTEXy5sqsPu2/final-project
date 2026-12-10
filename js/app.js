function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.display === 'none') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}

function toggleAccordion(e) {
    //Either toggle accordion or copy code to clipboard
    if (e.target.tagName === 'CODE') {
        //Copy code to clipboard
        const type = 'text/plain';
        const clipboardItemData = {
            [type]: e.target.textContent,
        };

        const clipboardItem = new ClipboardItem(clipboardItemData);
        
        navigator.clipboard.write([clipboardItem]).then(() => {
            console.log('Copied to clipboard');
        }).catch((err) => {
            //Not all browsers support the Clipboard.
            console.error('Failed to copy: ', err);
        });
        return;
    }

    //Toggle accordion
    e.target.closest('.accordion').classList.toggle('expanded');
}