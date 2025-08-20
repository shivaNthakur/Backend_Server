// ✅ Custom API Error class to standardize error responses
// Extends the built-in JavaScript Error class to add more properties.

class ApiError extends Error {

    // Constructor accepts: statusCode, message, errors array, optional stack trace
    constructor(
        statusCode,                           // HTTP status code (like 400, 404, 500)
        message = "Something went wrong",      // Default error message if none provided
        errors = [],                           // Optional: detailed validation or custom errors
        stack = ""                             // Optional: custom stack trace
    ) {
        super(message); // Calls the parent Error class constructor to initialize message

        this.statusCode = statusCode; // Stores the HTTP status code
        this.data = null; // Generally used to return no data in error responses
        this.message = message; // Stores the error message
        this.success = false; // Flag to indicate failure (useful for frontend error handling)
        this.errors = errors; // Stores additional error details (like validation errors)

        // If custom stack trace provided, use it. Otherwise, capture the current stack trace.
        if (stack) {
            this.stack = stack; // Use provided stack trace
        } else {
            Error.captureStackTrace(this, this.constructor); 
            // Automatically generate stack trace starting from this constructor (skip previous levels)
        }

        // We need to create middle-ware to handle error this we are inheriting propert from error class in which changes are not allowed
    }
}

export { ApiError };





/*

✅ Detailed Explanation of Each Part

🔸 class ApiError extends Error
	•	Creates a custom error class.
	•	Inherits properties and methods from the built-in Error class.

⸻

🔸 super(message)
	•	Calls the constructor of the Error class to store the provided error message.

⸻

🔸 this.statusCode
	•	Stores the HTTP status code (e.g. 400, 500).
	•	Helps in correctly sending status codes in the HTTP response.

⸻

🔸 this.data = null
	•	API errors generally don’t return any data.
	•	Can be customized if you want to return partial data in some scenarios.

⸻

🔸 this.message
	•	Stores the error message for easy retrieval.

⸻

🔸 this.success = false
	•	Always false for errors.
	•	Makes the response structure consistent with success responses.

⸻

🔸 this.errors = errors
	•	Allows attaching additional error details like form validation errors.

	•	Example:
                {
                    "errors": [
                        { "field": "email", "message": "Email is invalid" }
                    ]
                } 

🔸 Error.captureStackTrace(this, this.constructor)
	•	Captures the stack trace starting from this class.
	•	Useful for debugging without showing unnecessary stack levels from the framework.

⸻

🔸 if (stack) this.stack = stack
	•	You can provide a custom stack trace if needed (for special logging).






✅ Possible Interview Questions
	1.	Why do you need a custom API error class?
	•	For consistent, detailed, and structured error responses.
	2.	Why do you extend the Error class?
	•	To inherit JavaScript’s native error behavior (stack traces, error messages) and add custom properties.
	3.	What is Error.captureStackTrace?
	•	It captures the stack trace starting from where the error was created (skips irrelevant layers).
	4.	Why do you have a success field in an error?
	•	To keep the response structure consistent with successful responses, making client-side checks easier.
	5.	Why would you include an errors array?
	•	To handle complex validation scenarios where multiple fields can have different errors. 

*/