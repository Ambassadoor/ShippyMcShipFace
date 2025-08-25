import { getDocks } from "./database.js";

export const DockList = () => {
    const docks = getDocks();

    let docksHTML = "<h3>Docks</h3>"

    docks.forEach(dock => docksHTML += `<p class="list_item" data-type="dock" data-id="${dock.id}" data-capacity="${dock.volume}">${dock.location}</p>`)

    return docksHTML
}