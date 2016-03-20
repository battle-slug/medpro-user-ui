export function setOptReducer(state = initialState, action = {}) {
    console.log('itemsReducer was called with state', state, 'and action', action)

    switch (action.type) {

        case 'SCHEDULE':
            return {
                ...state,
                schedule: action.data
            }
        case 'ADD_REGS':
            return {
                ...state,
                optionsReg: action.data
            }
        case 'ADD_SPECS':
            return {
                ...state,
                optionsSpec: action.data
            }
        case 'SEARCH_TYPE':
            return {
                ...state,
                searchType: action.data
            }
        case 'DOCTORS':
            return {
                ...state,
                doctors: action.data
            }
        case 'CLINICS':
            return {
                ...state,
                clinics: action.data
            }
        case 'HOME':
            return {
                ...state,
                home: action.data
            }
        case 'KIDS':
            return {
                ...state,
                kids: action.data
            }
        case 'LOCATION':
            return {
                ...state,
                location: action.data
            }
        case 'ORDER_BY':
            return {
                ...state,
                orderBy: action.data
            }
        case 'SPEC_ID':
            return {
                ...state,
                specialityId: action.data
            }
        case 'SPEC_NAME':
            return {
                ...state,
                specName: action.data
            }
        case 'REG_ID':
            return {
                ...state,
                regionId: action.data
            }
        case 'NETWORK':
            return {
                ...state,
                network: action.data
            }
        case 'DOCTOR':
            return {
                ...state,
                doctor: action.data
            }
        case 'CLINIC':
            return {
                ...state,
                clinic: action.data
            }
        case 'CLINDOCS':
            return {
                ...state,
                clindocs: action.data
            }
        case 'PROMOS':
            return {
                ...state,
                promos: action.data
            }
        default:
            return state;
    }
}