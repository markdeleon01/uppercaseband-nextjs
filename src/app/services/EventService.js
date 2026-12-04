import axios from 'axios'

const getEvents = async function () {
	const resp = await axios
		.get(
			'/api/events'
		)
	return resp.data
}

export const fetchEvents = getEvents
