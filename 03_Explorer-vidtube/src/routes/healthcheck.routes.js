import { Router } from "express";

import { healtcheck } from "../controllers/healthcheck.controller.js";

const router = Router();
// /api/v1/healthcheck/test


router.route("/").get(healtcheck) // 	•	If someone hits the endpoint /api/v1/healthcheck with a GET request, the healtcheck controller will handle the response.
router.route("/test").get(healtcheck)

export default router;






/*



🚀 Explanation:
	•	.route() method allows chaining of HTTP methods for a single endpoint.
	•	Example: You can write .get(), .post(), .put(), etc., for the same route.
	•	.get() specifies that this route will respond to GET HTTP requests.
	•	healtcheck is the controller function that handles the logic for this request (it could return server status, database status, etc.).

✅ Interview Questions:
	1.	What is express.Router and why do we use it?
	•	Used to group and modularize routes to keep code clean.
	2.	How can you mount multiple routers in a project?
	•	By using app.use('/path', router) for each router.
	3.	What are chained routes in Express?
	•	Using .route() to chain different HTTP methods like .get(), .post() on the same route.
	4.	How do you organize routes for a scalable project?
	•	Use separate route files, use controllers for logic, and use route prefixes like /api/v1/users.
	5.	Can multiple routes point to the same controller?
	•	Yes, as in your example / and /test both point to healtcheck controller.



 */