function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.display === 'none') {
        sidebar.style.display = 'block';
    } else {
        sidebar.style.display = 'none';
    }
}

function parseMarkdown(event) {
    let selection = window.getSelection();
    const y = selection.anchorOffset;
    console.log(selection.anchorNode.textContent[y - 1], y - 1, selection.anchorNode.textContent.length);
    let output = parse(selection.anchorNode);
    console.log(output);
}

document.addEventListener('input', (event) => {
    parseMarkdown(event);
    switch (event.inputType) {
        case 'insertLineBreak':
            break;
    }
});

//1. typed
//2. scan container for matches

//Recursive scanner
function parse(parent) {
    let children = [];
    for (const child of parent.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
            const textline = child.textContent;

            for (let index = 0; index < textline.length; index++) {
                const char = textline[index];
                
                switch (char) {
                    case '"':
                    case '\'':
                    case '`':
                        console.log("Here");
                        const nextindex = textline.indexOf(char, index++);
                        const nextsplit = textline.indexOf('\n', index++);

                        if (!nextindex || (nextsplit < nextindex && nextsplit !== -1))
                            continue; //Next line is before we need to seperate

                        console.log("Here");

                        let child = document.createElement('code');
                        child.textContent = textline.substring(index, nextindex);

                        children.push(parse(child));
                        index = nextindex; //For now skip sub
                        break; 
                    case '\n':
                        children.push(document.createElement('br'));
                    default:
                        if (children.length == 0 || !children[children.length - 1].nodeType)
                            children.push(document.createTextNode(''));

                        children[children.length - 1].textContent += char;

                        break;
                }
            }
                     
        } else {
            children.push(parse(child));
        }
    }

    parent.childNodes = children;
    return parent;
}

/*function parse(text) {
    let children = [];

    for (let index = 0; index < text.length; index++) {
        const char = text[index];

        switch (char) {
            

        }   
    }
}*/

//MARKDOWN:
//TEXT[]

//TEXT:
//(<RAWTEXT>|Header|Block|Link|Image)

// Headers:
// (# )<TEXT>(\n)
// (## )<TEXT>(\n)
// (### )<TEXT>(\n)
// (#### )<TEXT>(\n)
// (##### )<TEXT>(\n)
// (###### )<TEXT>(\n)

// Blocks:
// ('|`|")<TEXT>('|`|")

// Link:
// ([)<RAWTEXT>(])(()<URL>())

// Image:
// (![)<RAWTEXT>(])(()<URL>())

// URL: for now any url is considered valid. No sharing functionality so you can only hack yourself.
// <RAWTEXT>

function parseText(data) {

}

function parseRawText(text) {
    let index = 0;
    for (; index < text.length; index++) {
        const char = text[index];
        
        if (['#', '[', ']', '!', '\'', '`', '"'].includes(char)) {
            break;
        }
    }

    return text.substring(0, index);
}

function parseURL(text) {
    return parseRawText(text);
}

function read() {
    let text = "# Hello";
    let index = 0;

    while (text.length > index) {
        let char = text[index];

        text.indexOf()
        ['\'', '`', '"', '#', '!', '['].includes(char)

        index++;
    }
}