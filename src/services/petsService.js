import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getPets = () => {
    return axios.get(API_URL);
};

export const addPet = (data) => {
    return axios.post(API_URL, data);
};

export const updatePet = (id, data) => {
    return axios.patch(`${API_URL}/${id}`,data);
};

export const deletePet = (id) => {
    return axios.delete(`${API_URL}/${id}`);
} ;