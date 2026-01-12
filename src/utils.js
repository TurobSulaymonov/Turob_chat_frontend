import axios from 'axios'

export const makeRequest = axios.create({
	baseURL: 'http://localhost:4100/api/',
	withCredentials: true,
})
