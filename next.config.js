/** @type {import('next').NextConfig} */
const apiUrl = (process.env.API_URL || 'http://localhost:3001').replace(/\/+$/, '')

const nextConfig = {
	async rewrites() {
		return [
			{
				source: '/api/:path*',
				destination: `${apiUrl}/:path*`,
			},
		]
	},
}

module.exports = nextConfig
