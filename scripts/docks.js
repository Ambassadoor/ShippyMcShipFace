import { getDocks } from "./database.js";
import { getHaulers } from "./database.js";
import { getContracts } from "./database.js";


export const DockList = () => {
    const docks = getDocks();

    const sortedDocks = structuredClone(docks).sort((a,b) => a.location.localeCompare(b.location))

    let docksHTML = "<h3>Docks</h3>"

    sortedDocks.forEach(dock => docksHTML += `<p class="list_item" data-type="dock" data-id="${dock.id}" data-location="${dock.location}">${dock.location} can hold ${dock.volume} million tons of cargo</p>`)

    return docksHTML
}

const joinWithCommasAnd = (arr) => {
    if (arr.length === 0) return "";
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return arr.join(" and ");
    return arr.slice(0, -1).join(", ") + ", and" + arr[arr.length - 1];
}

export const handleDockClick = (e) => {
    const target = e.target
    
    if (target.dataset.type === "dock") {
        const haulers = getHaulers()
        const contracts = getContracts().filter(contract => contract.dockId === Number(target.dataset.id))

        const docked = haulers.filter(hauler => hauler.dock === Number(target.dataset.id) && contracts.find(contract => contract.haulerId === hauler.id)).map(hauler => hauler.name)

        window.alert(`The ${target.dataset.location} dock is currently unloading ${docked.length? joinWithCommasAnd(docked) : "nothing"}`)
    }
}