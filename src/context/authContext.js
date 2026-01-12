import { createContext, useEffect, useState } from 'react'

import { makeRequest } from '../utils'

export const AuthContext = createContext()

export const AuthContextProvider = ({ children }) => {
	const [currentUser, setCurrentUser] = useState(() => {
		const user = localStorage.getItem('user')

		if (!user || user === 'undefined') return null

		try {
			return JSON.parse(user)
		} catch (err) {
			console.error('Invalid user in localStorage:', user)
			return null
		}
	})

	const login = async inputs => {
		const res = await makeRequest.post('auth/login', inputs)

		setCurrentUser(res.data)
	}

	useEffect(() => {
		if (currentUser) {
			localStorage.setItem('user', JSON.stringify(currentUser))
		} else {
			localStorage.removeItem('user')
		}
	}, [currentUser])

	return (
		<AuthContext.Provider value={{ currentUser, login }}>
			{children}
		</AuthContext.Provider>
	)
}
