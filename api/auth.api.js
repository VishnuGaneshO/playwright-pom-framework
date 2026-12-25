class AuthApi {

    constructor(request) {
        this.request = request;
    }

    async register(name, email, password) {
        return await this.request.post('/notes/api/users/register', {
            data: { name, email, password }
        })
    }

    async login(email, password) {
        return await this.request.post('/notes/api/users/login', { data: { email, password } })
    }

}

module.exports = { AuthApi };