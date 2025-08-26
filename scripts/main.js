import { ShippingShipsList, handleShippingShipClick } from "./shippingShips.js";
import { HaulerList, handleHaulerClick } from "./haulers.js";
import { DockList, handleDockClick } from "./docks.js";


const shipsContainer = document.querySelector(".Ships")
const haulerContainer = document.querySelector(".Haulers")
const dockContainer = document.querySelector(".Docks")

shipsContainer.innerHTML = ShippingShipsList();
haulerContainer.innerHTML = HaulerList();
dockContainer.innerHTML = DockList();

document.addEventListener("click", handleHaulerClick)
document.addEventListener("click", handleShippingShipClick)
document.addEventListener("click", handleDockClick)
