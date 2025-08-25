import { getShippingShips } from "./database.js";

export const ShippingShipsList = () => {
    const shippingShips = getShippingShips()

    let shippingShipsHTML = `<h3>Shipping Ships</h3>`

    shippingShips.forEach(ship => shippingShipsHTML += `<p class="list_item" data-type="list_item" data-id="${ship.id}" data-carrier="${ship.carrier}">${ship.name}</p>`)

    return shippingShipsHTML
}