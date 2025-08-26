import { getHaulers } from "./database.js"
import { getShippingShips } from "./database.js";

export const HaulerList = () => {
    const haulers = getHaulers()

    const sortedHaulers = structuredClone(haulers).sort((a,b) => a.name.localeCompare(b.name))

    let haulersHTML = '<h3>Haulers</h3>';

    sortedHaulers.forEach(hauler => haulersHTML += `<p class="list_item" data-type="hauler" data-id="${hauler.id}" data-dock="${hauler.dock}">${hauler.name}</p>`)

    return haulersHTML
}

export const handleHaulerClick = (e) => {
    const target = e.target
    
    if (target.dataset.type === "hauler") {

        const ships = getShippingShips()

        const count = ships.filter(ship => ship.carrier === Number(target.dataset.id)).length
        window.alert(`This ship is carrying ${count} ships.`)
    }
}