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
    ]
}


export const getDocks = () => {
    return database.docks
}

export const getHaulers = () => {
    return database.haulers
}