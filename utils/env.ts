exportconst env = {
	sauce: {
		username: process.env.SAUCE_USER ?? '',
		password: process.env.SAUCE_PASS ?? ''
	},
	demoqa: {
		password: process.env.DEMOQA_PASS ?? '',
	}
}