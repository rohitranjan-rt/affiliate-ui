import axios from "axios";


const UPDATE_URL = '/api/updateItem';




export const updateService = (id, data) => axios.put(UPDATE_URL + `?id=${id}`, data);


export const UpdateSvc = (id, data) => {
    console.log('Update URL from service', UPDATE_URL + `?id=${id}`)
    console.log('Update URL from service, data', data)
axios.put(UPDATE_URL + `?id=${id}`,data);

} 