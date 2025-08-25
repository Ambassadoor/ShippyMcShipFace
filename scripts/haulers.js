import { getHaulers } from "./database.js"

export const HaulerList = () => {
    const haulers = getHaulers()

    let haulersHTML = '<h3>Haulers</h3>';

    haulers.forEach(hauler => haulersHTML += `<p class="list_item" data-type="hauler" data-id="${hauler.id}" data-dock="${hauler.dock}">${hauler.name}</p>`)

    return haulersHTML
}