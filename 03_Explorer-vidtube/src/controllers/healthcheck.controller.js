import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const healtcheck = asyncHandler(async (req, res) => {
    return res
        .status(200)
        .json(new ApiResponse(200, "ok", "Health check passed"))
}
)

export {healtcheck};



/*

🚀 Detailed Explanation:
	•	✅ asyncHandler:
	•	It wraps the healtcheck function.
	•	If any unhandled error occurs in this async function, asyncHandler will catch it and pass it to the global error handler.
	•	✅ HTTP Request-Response Cycle:
	•	req: The incoming request object. (Unused here, but always available.)
	•	res: The response object used to send data back to the client.
	•	✅ res.status(200):
	•	Sets HTTP status to 200 → indicates success.
	•	✅ res.json():
	•	Sends the JSON response back to the client.
	•	✅ new ApiResponse(200, “ok”, “Health check passed”):
	•	A consistent response format:
	•	statusCode = 200
	•	data = "ok"
	•	message = "Health check passed"
	•	success = true (automatically set by ApiResponse class if statusCode < 400)

⸻
✅ Potential Interview Questions
	1.	Why use asyncHandler instead of try-catch?
	•	It reduces boilerplate and automatically forwards errors to the global error handler.
	2.	What is the role of ApiResponse class?
	•	To create a consistent response format for all API responses.
	3.	Why should we standardize API responses?
	•	It helps frontend developers predict the response structure and simplifies error handling on the client side.
	4.	What happens if an error is thrown in an async route?
	•	Without asyncHandler, the error would crash the server if not caught.
	5.	How does Express handle errors in async functions?
	•	By default, Express does not catch promise rejections in async routes unless wrapped with middleware like asyncHandler.
	6.	Why do we export controller functions?
	•	To use them in route definitions and keep code modular.

⸻
✅ Full Controller Flow (Quick Recap)

Step
Action
1
Client makes a GET request
2
Router maps the request to healtcheck
3
asyncHandler wraps the async function
4
ApiResponse sends a structured JSON response
5
If error → asyncHandler passes it to Express



 */