import { getDocks } from "./database.js";

export const DockList = () => {
    const docks = getDocks();

    let docksHTML = "<ul>"

    docks.forEach(dock => docksHTML += `<li data-id="${dock.id}" data-capacity="${dock.capacity}>${dock.location}</li>`)

    docksHTML += `</ul>`

    return docksHTML
}