import axios from 'axios'

const getDiscography = async function () {
	const resp = await axios
        .get(
            '/api/discography'
        )
    return resp.data
}

export const fetchDiscography = getDiscography
