const database = {
    docks: [
    { id: 1, location: "Shanghai, China", volume: "43.5" },
    { id: 2, location: "Busan, South Korea", volume: "21.6" },
    { id: 3, location: "Rotterdam, The Netherlands", volume: "14.35" },
    { id: 4, location: "Antwerp, Belgium", volume: "12.04" }
    ],
    haulers: [
        { id: 1, name: "Pioneering Spirit", dock: 2},
        { id: 2, name: "Boaty McBoatface", dock: 4},
        { id: 3, name: "Seawise Giant", dock: 2},
        { id: 4, name: "Ever Given", dock: 1},
        { id: 5, name: "MSC Oscar", dock: 3},
        { id: 6, name: "Maersk Mc-Kinney Moller", dock: 1},
        { id: 7, name: "HMM Algeciras", dock: 4},
    ], 
    shippingShips: [
    { id: 1, name: "Esso Atlantic", carrier: 3 },
    { id: 2, name: "Prairial", carrier: 6 },
    { id: 3, name: "Palais Royal", carrier: 2 },
    { id: 4, name: "Rivoli", carrier: 5 },
    { id: 5, name: "Champs Élysée", carrier: 1 },
    { id: 6, name: "Ever Ace", carrier: 7 },
    { id: 7, name: "Nissei Maru", carrier: 4 },
    { id: 8, name: "MSC Gülsün", carrier: 2 },
    { id: 9, name: "HMM Rotterdam", carrier: 5 },
    { id: 10, name: "CMA CGM Trocadero", carrier: 1 },
    ], 
    dockHaulerContracts: [
        { dockId: 1, haulerId: 2 },
        { dockId: 1, haulerId: 5 },
        { dockId: 1, haulerId: 7 },
        { dockId: 2, haulerId: 1 },
        { dockId: 2, haulerId: 3 },
        { dockId: 3, haulerId: 4 },
        { dockId: 3, haulerId: 6 },
        { dockId: 4, haulerId: 2 },
        { dockId: 4, haulerId: 7 }
    ]
}


export const getDocks = () => {
    return database.docks
}

export const getHaulers = () => {
    return database.haulers
}

export const getShippingShips = () => {
    return database.shippingShips
}

export const getContracts = () => {
    return database.dockHaulerContracts
}