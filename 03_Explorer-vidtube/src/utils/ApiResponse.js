// error response and API response is always in class form

class ApiResponse {
    constructor(statusCode, data, message = "Success"){
        this.statusCode = statusCode
        this.data = data
        this.message = message
        this.success = statusCode < 400
    }
}

export { ApiResponse }





/*

✅ Detailed Explanation (Line by Line)

🔹 class ApiResponse { ... }
	•	A JavaScript class that acts as a reusable template for sending structured API responses.

🔹 constructor(statusCode, data, message = "Success")
	•	constructor is a special function that initializes objects of the class.
	•	Accepts:
	•	statusCode → HTTP response status (like 200 for OK, 404 for Not Found)
	•	data → Actual response data (user object, token, list, etc.)
	•	message → Optional message string (default is "Success")

🔹 this.statusCode = statusCode
	•	Stores the provided status code in the class object.

🔹 this.data = data
	•	Stores the provided data.

🔹 this.message = message
	•	Stores the provided message.

🔹 this.success = statusCode < 400
	•	Automatically determines if the response is a success based on the status code.
	•	HTTP success codes are < 400 → This flag simplifies client-side error handling.
	•	Example:
	•	200 → success = true
	•	404 → success = false

⸻



✅ Interview Questions
	1.	Why would you wrap API responses in a class?
	•	For consistency, scalability, and to standardize the API structure.
	2.	What is the purpose of the success flag?
	•	To quickly determine if the API response indicates a success or failure without manually checking the status code.
	3.	Why is statusCode < 400 used?
	•	HTTP success codes are in the 200–399 range. Codes 400 and above indicate errors.
	4.	How does this class improve API design?
	•	It provides a predictable response structure, making client-side integration easier.
	5.	What’s the difference between this and the error handler?
	•	This class handles successful responses. Errors should be wrapped using a separate ApiError class.

 */