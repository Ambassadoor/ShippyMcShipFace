import { getShippingShips } from "./database.js";

export const ShippingShipsList = () => {
    const shippingShips = getShippingShips()

    let shippingShipsHTML = `<ul>`

    shippingShips.forEach(ship => shippingShipsHTML += `<li data-id="${ship.id}" data-carrier="${ship.carrier}">${ship.name}</li>`)

    shippingShipsHTML += `</ul>`

    return shippingShipsHTML
}