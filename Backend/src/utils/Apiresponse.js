class ApiResponse {
    constructor(statuscode, data, message = "Success"){
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = statuscode < 400 
    }
}