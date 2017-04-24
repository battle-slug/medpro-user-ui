import store from './store.js'
import {setRegCreator, setSpecCreator, doctorsCreator, clinicsCreator, setDocCreator, setClinCreator, locationCreator, setDiscountsCreator, searchTypeCreator} from './actions.js'


export function  regDispatcher(optionsReg) {
    store.dispatch(setRegCreator(optionsReg));
};

export function  specDispatcher(optionsSpec) {
    store.dispatch(setSpecCreator(optionsSpec))
};

export function docDispatcher(doctors) {
    store.dispatch(doctorsCreator(doctors));
};

export function clinDispatcher(clinics) {
    store.dispatch(clinicsCreator(clinics));
};

export function docIndDispatcher(doctor) {
    store.dispatch(setDocCreator(doctor));
};

export function clinIndDispatcher(clinic) {
    store.dispatch(setClinCreator(clinic));
};

export function locationDispatcher(location) {
    store.dispatch(locationCreator(location));
};

export function discountsDispatcher(discounts) {
    store.dispatch(setDiscountsCreator(discounts));
};

export function searchTypeDispatcher(searchType) {
    store.dispatch(searchTypeCreator(searchType));
};
