const asyncHandler = (requestHandler) => {
    return (req, res, next) => { // next is middle-ware
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}


export {asyncHandler};





/*🔹 1. What is asyncHandler?

It is a Higher-Order Function (HOF) → A function that takes a function as an argument and returns another function.

🔸 Purpose:

It is used to handle async errors in Express.js without writing repetitive try...catch blocks in every route.


	•	requestHandler: This is usually your controller function (like a route handler) which is asynchronous and can throw errors.
    	•	Example:
                    asyncHandler(async (req, res, next) => { 
                                const user = await User.findById(req.params.id);
                                res.json(user);
                            });


    •	req: The incoming HTTP request
	•	res: The HTTP response
	•	next: A function to pass control to the next middleware or to handle errors.

.) Promise.resolve(requestHandler(req, res, next))
	•	Converts the requestHandler (which is usually an async function) into a Promise.
	•	If the function throws an error or rejects, the error is caught by the .catch().


🔹 5. .catch((err) => next(err))
	•	If any Promise gets rejected or any error is thrown inside requestHandler, it will be caught here.
	•	next(err) → Passes the error to the Express error-handling middleware.




    📌 Interview Questions
	1.	Why do we need asyncHandler?
	•	To avoid repetitive try-catch blocks and automatically handle async errors in Express.js.
	2.	What is the role of Promise.resolve here?
	•	It ensures that whether the function is async or not, it is treated as a Promise to catch errors properly.
	3.	What does next(err) do in Express?
	•	Passes the error to Express’s default or custom error-handling middleware.
	4.	Can we use try-catch without asyncHandler?
	•	Yes, but it’s inefficient and not scalable when you have many routes.
	5.	What is the difference between sync and async middleware?
	•	Sync middleware errors are automatically handled by Express. Async middleware errors need manual handling unless wrapped like this.



















*/