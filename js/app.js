const outputbox = document.querySelector('#textresult');
const filterbox = document.querySelector('#filter');

let pages = null;
let currentpage = 0;

//Load pages
function load() {
    pages = JSON.parse(localStorage.getItem('Notepad'));
    if (pages == null || pages.length == 0) {
        pages = [{text: example[0], time: new Date().getTime()}];
        save();
    }
    refreshNav();
    showPage(0);
}
load();

//Save after each edit
function save() {
    localStorage.setItem('Notepad', JSON.stringify(pages, null, 2));
}

//Adds a page from an example
function newPage() {
    pages.push({text: example[0], time: new Date().getTime()});
    save();
    refreshNav();
}

//Shows a page, index to help the input box know what page to manually save.
function showPage(index) {
    document.querySelector('#textinput').value = pages[index].text;
    currentpage = index;

    const result = parseMarkdown((pages[index]).text);
    outputbox.innerHTML = result;
}

//Simple highlight search
function search() {
    const searchelement = document.querySelector('#search');
    
    for (const child of outputbox.children) {
        if (searchelement.value.length >= 3 && child.innerText.toLowerCase().includes(searchelement.value.toLowerCase())) {
            child.style.backgroundColor = 'var(--accent)';
        } else {
            child.style.backgroundColor = '';
        }
    }
}

//rebuilds the sidebar document navigation
function refreshNav() {
    const nav = document.querySelector('#navigation');

    while (nav.firstChild) {
        nav.removeChild(nav.firstChild);
    }

    //Done this way so that i keep the absolute index keys for the array
    //just makes the delete and show simpler.
    let filteredvalues = Object.keys(pages).filter((index) => {
        const page = pages[index];
        const time = (new Date(Date.now() - Number(filter.value))).getTime(); 
        return page.time >= time;
    })

    //sort indices
    filteredvalues = filteredvalues.sort((index) => {
        const page = pages[index];
        const time = new Date().getTime();
        return time - page.time;
    })

    filteredvalues.forEach((index) => {
        const page = pages[index].text;

        nav.appendChild(cloneTemplate('#navtemplate', {
            'button:first-child': {'onclick': () => {showPage(index);}, 'innerText': getFirstLine(page) },
            'button:last-child': {'onclick': () => {deletePage(index);}}
        }));
    })
}

//destroys a page and saves to make sure it doesnt return
function deletePage(index) {
    pages.splice(index, 1);

    if (pages.length == 0)
        pages.push({text: example[0], time: new Date().getTime()});

    if (currentpage == index) showPage(0);

    save();
    refreshNav();
}

//gets the first line of the markdown
//we will use this as a title for navigational purposes.
function getFirstLine(text) {
    ['#', '*', '\'', '"', '`', '_', '~', '-'].forEach((value) => {
        text = text.replace(value, '');
    });

    if (text.length == 0) return "No Title";
    let val = text.split('\n')[0].trim();
    if (val.length == 0) return "No Title";
    return val;
}

//Toggle the nav sidebar.
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.display === 'none') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}

//Update the markdown viewer on each input of the input box.
document.querySelector('#textinput').addEventListener('input', (event) => {
    const result = parseMarkdown(event.target.value);
    outputbox.innerHTML = result;
    
    pages[currentpage].text = event.target.value;
    pages[currentpage].time = new Date().getTime();
    save();
});


// --- Helper functions i created ---

//Sets options of an object, no matter how long the path.
//Allowing for one liner styling and data setting.
//Example:
//setOptions(element, { 'style.display': 'none' });
function setOptions(element, Options) {
    for (const [key, value] of Object.entries(Options)) {
        let paths = key.split('.');
        let direction = element;
        for (let index = 0; index < paths.length - 1; index++) {
            direction = direction[paths[index]];
        }

        direction[paths[paths.length - 1]] = value;
    }

    return element;
}

//Locates a html template
//Obtains a copy
//And sets the data you might want on it, no matter what child.
function cloneTemplate(Query, Data = {}) {
    const Template = document.querySelector(Query);
    const Clone = Template.content.firstElementChild.cloneNode(true);

    for (const [key, value] of Object.entries(Data)) {
        let Element;
        if (key.length == 0)
            Element = Clone;
        else {
            Element = Clone.querySelector(key);
        }

        setOptions(Element, value);
    }

    return Clone;
}