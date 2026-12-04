import axios from 'axios'

const getMembers = async function () {
	const resp = await axios
        .get(
            '/api/members'
        )
    return resp.data
}

export const fetchMembers = getMembers
