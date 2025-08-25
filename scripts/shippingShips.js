import { getShippingShips } from "./database.js";
import { getHaulers } from "./database.js";

export const ShippingShipsList = () => {
    const shippingShips = getShippingShips()

    let shippingShipsHTML = `<h3>Shipping Ships</h3>`

    shippingShips.forEach(ship => shippingShipsHTML += `<p class="list_item" data-type="ship" data-id="${ship.id}" data-carrier="${ship.carrier}">${ship.name}</p>`)

    return shippingShipsHTML
}

export const handleShippingShipClick = (e) => {
    const target = e.target

    if (target.dataset.type === "ship") {
        const haulers = getHaulers();

        const hauler = haulers.find(hauler => hauler.id === Number(target.dataset.carrier)).name

        window.alert(`${target.textContent} is being hauled by ${hauler}.`)
    }
} 