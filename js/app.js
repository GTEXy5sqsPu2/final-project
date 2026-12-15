function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.display === 'none') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}

const outputbox = document.querySelector('#textresult');
document.querySelector('#textinput').addEventListener('input', (event) => {
    const result = parseMarkdown(event.target.value);
    outputbox.innerHTML = result;
});

// To Speedup this process as there is probably no need for a fully implemented parser.
// We are only going to be doing pattern matching and replacing.
function parseMarkdown(text) {
    text = parseHeaders(text);
    text = parseCode(text);
    text = parseImage(text);
    text = parseLinks(text);
    text = text.replace('\n', '<br/>');

    return text;
}

// Headers:
// (# )<TEXT>(\n)
// (## )<TEXT>(\n)
// (### )<TEXT>(\n)
// (#### )<TEXT>(\n)
// (##### )<TEXT>(\n)
// (###### )<TEXT>(\n)
// <h*><TEXT></h*>
function parseHeaders(text) {
    const variations = ['###### ', '##### ', '#### ','### ', '## ', '# '];
    variations.forEach((variation) => {
        let index = -1;
        const header = 'h' + String(variation.length - 1);

        let forceskip = 0;
        while ((index = text.indexOf(variation, forceskip)) != -1) {
            let textend = text.indexOf('\n', index);
            if (textend == -1) {
                forceskip = index + 1;
                continue;
            }    

            text = replaceSection(text, textend, textend, '</' + header + '>');
            text = replaceSection(text, index, index + variation.length, '<' + header + '>');
        }
    });

    return text;
}

//Ordered Lists
function parselist(text) {
    //Start = "1. "
    //End = "\n\n"

    let index = -1;
    let forceskip = 0;

    while ((index = text.indexOf('. ', forceskip)) != -1) {
        let textend = text.indexOf('\n\n', index);
        if (textend == -1) {
            forceskip = index + 1;
            continue;
        }    

        text = replaceSection(text, textend, textend, '</' + header + '>');
        text = replaceSection(text, index, index + variation.length, '<' + header + '>');
    }

    return text;
}

//Replaces a section of text while keeping everything else
function replaceSection(text, start, end, value) {
    return text.substring(0, start) + value + text.substring(end, text.length);
}

// Blocks:
// ('|`|"|**)<TEXT>('|`|"|**)
// <tag><TEXT></tag>
function parseCode(text) {
    const variations = {'\'': 'code', '"': 'code', '`': 'code', '**': 'strong', '*': 'em', '~~': 's', '--': 's', '__': 'u'};
    Object.keys(variations).forEach((varation) => {
        let index = -1;

        let forceskip = 0;
        while ((index = text.indexOf(varation, forceskip)) != -1) {
            let textend = text.indexOf(text[index], index + varation.length);
            
            if (textend == -1) {
                forceskip = index + 1;
                continue;
            }    
            
            text = replaceSection(text, textend, textend + varation.length, '</' + variations[varation] +'>');
            text = replaceSection(text, index, index + varation.length, '<' + variations[varation] + '>');
        }
    });

    return text;
}

// Link:
// ([)<RAWTEXT>(])(()<URL>())
function parseLinks(text) {
    let forceskip = 0;
    let index = -1;
    while ((index = text.indexOf('[', forceskip)) != -1) {
        let textmiddle = text.indexOf('](');
        let textend = text.indexOf(')');

        if (textmiddle > textend || textmiddle == -1 || textend == -1) {
            forceskip = index + 1;
            continue;
        }

        const value = text.substring(index + 1, textmiddle);
        const url = text.substring(textmiddle + 2, textend);

        text = replaceSection(text, index, textend + 1, '<a href="' + url + '">' + value + '</a>');
    }


    return text;
}

// Image:
// (![)<RAWTEXT>(])(()<URL>())
function parseImage(text) {
    let forceskip = 0;
    let index = -1;
    while ((index = text.indexOf('![', forceskip)) != -1) {
        let textmiddle = text.indexOf('](');
        let textend = text.indexOf(')');

        if (textmiddle > textend || textmiddle == -1 || textend == -1) {
            forceskip = index + 1;
            continue;
        }

        const value = text.substring(index + 2, textmiddle);
        const url = text.substring(textmiddle + 2, textend);

        text = replaceSection(text, index, textend + 1, '<img src="' + url + '" alt="' + value + '">');
    }


    return text;
}