function generateUser() {
    const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    return {
        name: `Test User ${uniqueId}`,
        email: `user_${uniqueId}@example.com`,
        password: `Password_${uniqueId}`
    };
}

module.exports = { generateUser };