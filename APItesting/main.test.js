const axios = require('axios');

//test 1
test('Get all book list', async () => {
	const response = await axios.get('https://demoqa.com/BookStore/v1/Books', {
		headers: {
			'Content-Type': 'application/json',
		},
	});
	console.log(response.data);
	expect(response.status).toEqual(200);
	expect(response.data.books).toHaveLength(8);
	expect(response.data.books[0]).toHaveProperty('isbn');
});

//test 2
test('Create new user', async () => {
	const userName = `diana_${Date.now()}`;
	const password = 'Test@12345';

	const response = await axios.post('https://demoqa.com/Account/v1/User', {
		userName: userName,
		password: password,
	});
	console.log(response.data);
	expect(response.status).toEqual(201);
	expect(response.data.books).toHaveLength(0);
	expect(response.data).toHaveProperty('userID');
	expect(response.data.username).toBe(userName);
});

//test 3
test('Check book existance', async () => {
	const response = await axios.get('https://demoqa.com/BookStore/v1/Book?ISBN=9781449325862');
	console.log(response.data);
	expect(response.status).toEqual(200);
	expect(response.data.isbn).toBe('9781449325862');
	expect(response.data.title).toBe('Git Pocket Guide');
});

//test 4
test('Check the book does not exist', async () => {
	const response = await axios.get('https://demoqa.com/BookStore/v1/Book?ISBN=1781449325862', {
		validateStatus: () => true,
	});

	console.log(response.data);
	expect(response.status).toEqual(400);
	expect(response.data.code).toBe('1205');
	expect(response.data.message).toBe('ISBN supplied is not available in Books Collection!');
});

//test 5
test('Generate token for new user', async () => {
	const userName = `diana_${Date.now()}`;
	const password = 'Test@12345';

	const createResponse = await axios.post('https://demoqa.com/Account/v1/User', {
		userName: userName,
		password: password,
	});

	const tokenResponse = await axios.post('https://demoqa.com/Account/v1/GenerateToken', {
		userName: userName,
		password: password,
	});

	expect(createResponse.status).toEqual(201);
	expect(createResponse.data.username).toBe(userName);

	expect(tokenResponse.status).toBe(200);
	expect(tokenResponse.data.status).toBe('Success');
	expect(typeof tokenResponse.data.token).toBe('string');
});
