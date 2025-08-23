import { getDocks } from "./database.js";

export const DockList = () => {
    const docks = getDocks();

    let docksHTML = "<h3>Docks</h3><ul>"

    docks.forEach(dock => docksHTML += `<li data-id="${dock.id}" data-capacity="${dock.volume}">${dock.location}</li>`)

    docksHTML += `</ul>`

    return docksHTML
}