export function setDocCreator(doctor) {
    return {
        type: 'DOCTOR',
        data: doctor
    }
};

export function setClinCreator(clinic) {
    return {
        type: 'CLINIC',
        data: clinic
    }
};

export function setRegCreator(optionsReg) {
    return {
        type: 'ADD_REGS',
        data: optionsReg
    }
};

export function setClinDocsCreator(clindocs) {
    return {
        type: 'CLINDOCS',
        data: clindocs
    }
};

export function setSpecCreator(optionsSpec) {
    return {
        type: 'ADD_SPECS',
        data: optionsSpec
    }
};

export function homeCreator(home) {
    return {
        type: 'HOME',
        data: home
    }
};

export function kidsCreator(kids) {
    return {
        type: 'KIDS',
        data: kids
    }
};

export function orderByCreator(orderBy) {
    return {
        type: 'ORDER_BY',
        data: orderBy
    }
};

export function searchTypeCreator(searchType) {
    return {
        type: 'SEARCH_TYPE',
        data: searchType
    }
};

export function doctorsCreator(doctors) {
    return {
        type: 'DOCTORS',
        data: doctors
    }
};

export function clinicsCreator(clinics) {
    return {
        type: 'CLINICS',
        data: clinics
    }
};

export function locationCreator(location) {
    return {
        type: 'LOCATION',
        data: location
    }
};

export function scheduleCreator(schedule) {
    return {
        type: 'SCHEDULE',
        data: schedule
    }
};

export function currentSpecIdCreator(specialityId) {
    return {
        type: 'SPEC_ID',
        data: specialityId
    }
};


export function currentRegIdCreator(regionId) {
    return {
        type: 'REG_ID',
        data: regionId
    }
};

export function networkCreator(network) {
    return {
        type: 'NETWORK',
        data: network
    }
};

export function specNameCreator(specName) {
    return {
        type: 'SPEC_NAME',
        data: specName
    }
};

export function setDiscountsCreator(discounts) {
    return {
        type: 'DISCOUNTS',
        data: discounts
    }
};
