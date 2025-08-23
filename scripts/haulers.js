import { getHaulers } from "./database.js"

export const HaulerList = () => {
    const haulers = getHaulers()

    let haulersHTML = '<h3>Haulers</h3><uL>';

    haulers.forEach(hauler => haulersHTML += `<li data-id="${hauler.id}" data-dock="${hauler.dock}">${hauler.name}</li>`)

    haulersHTML += "</ul>"

    return haulersHTML
}