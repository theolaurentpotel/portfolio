const praticiens = {
    "visio_oserlechangement": { calendar: 6717674 }, // Visio France
    "visio_oserlechangement_2": { calendar: 10371200 }, // Visio Etranger
};

const visio_tarifs = [

    // Valeur par défaut
    {
        name : "union-europeenne",
        appointmentTypeIdPaid : 64701559,
        appointmentTypeIdNotPaid: 66787763,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement"]["calendar"], 
        },
        acuityAPI : 1,
        tarif : {
            value : 33000,
            currency : "eur",
            symbol : "€"
        },
        formation: false,
        path: "/",
        idLocation: "1001",
    },

    // Prix au Canada
    {
        name : "canada",
        appointmentTypeIdPaid : 65030413,
        appointmentTypeIdNotPaid: 66789079,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement_2"]["calendar"],
        },
        acuityAPI : 2,
        tarif: {
            value : 50000,
            currency : "cad",
            symbol : "$CAD"
        },
        formation: false,
        path: "/ca/",
        idLocation: "1002",
    },

    // Prix au Maroc
    {
        name : "maroc",
        appointmentTypeIdPaid : 65030413,
        appointmentTypeIdNotPaid: 66789079,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement_2"]["calendar"],
        },
        acuityAPI : 2,
        tarif: {
            value : 50000,
            currency : "cad",
            symbol : "$CAD"
        },
        formation: false,
        path: "/ma/",
        idLocation: "1003",
    },


    
    {
        name : "union-europeenne",
        appointmentTypeIdPaid : 64701559,
        appointmentTypeIdNotPaid: 66787763,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement"]["calendar"], 
        },
        acuityAPI : 1,
        tarif : {
            value : 33000,
            currency : "eur",
            symbol : "€"
        },
        formation: false,
        path: "/ue/visio",
        idLocation: "1101",
    },
    // Prix au Canada
    {
        name : "canada",
        appointmentTypeIdPaid : 65030413,
        appointmentTypeIdNotPaid: 66789079,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement_2"]["calendar"],
        },
        acuityAPI : 2,
        tarif: {
            value : 50000,
            currency : "cad",
            symbol : "$CAD"
        },
        formation: false,
        path: "/ca/visio",
        idLocation: "1102",
    },

    // Prix au Maroc
    {
        name : "maroc",
        appointmentTypeIdPaid : 65030413,
        appointmentTypeIdNotPaid: 66789079,
        acuityAddress: "https://us02web.zoom.us/j/89415032352?pwd=Rlp2dDU1ODhGektNZ01MRlg4UCs2Zz09",
        calendarId: { 
            0: praticiens["visio_oserlechangement_2"]["calendar"],
        },
        acuityAPI : 2,
        tarif: {
            value : 50000,
            currency : "cad",
            symbol : "$CAD"
        },
        formation: false,
        path: "/ma/visio",
        idLocation: "1103",
    },

];
export { visio_tarifs };

