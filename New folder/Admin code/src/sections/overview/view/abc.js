// const AWS = require('aws-sdk');
// const jwt = require('jsonwebtoken');
// const { v4: uuidv4 } = require('uuid');

// // Create a DynamoDB DocumentClient instance
// const dynamodb = new AWS.DynamoDB.DocumentClient();
// const s3 = new AWS.S3();

// // Environment variables for admin credentials & table name
// const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
// const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
// const TABLE_NAME = process.env.PRODUCTS;
// const SUBSCRIBERS_TABLE_NAME = process.env.SUBSCRIBERS;
// const BUCKET_NAME = process.env.BUCKET_NAME;

// // Generate a JWT token
// const generateToken = (username) => {
//     const secret = process.env.JWT_SECRET_KEY;
//     const payload = { username };
//     const options = { expiresIn: '365d' };
//     return jwt.sign(payload, secret, options);
// };

// // Authenticate admin
// const authenticateAdmin = (username, password) => {
//     return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
// };

// // Main handler function
// exports.handler = async (event) => {
//     console.log("handlerEvent", event)

//     const httpMethod = event?.httpMethod;
//     const pathParameters = event?.pathParameters || {};
//     const productId = pathParameters?.productId;
//     const queryParams = event?.queryStringParameters || {};

//     // Check for JWT token in the Authorization header
//     const token = event.headers?.Authorization?.split(' ')[1];

//     // If it's a GET request for a single product or the catalogue
//     if (httpMethod === 'GET') {
//         if (productId) {
//             return await getProduct(productId);
//         } else if (queryParams.catalogue) {
//             return await getCatalogueFile();
//         } else if (queryParams.newsletter) {
//             return await getNewsletterFile();
//         }
//         else {
//             return await getAllProducts();
//         }
//     }

//     // Extract username and password from the request body
//     const body = await JSON.parse(event.body);
//     const username = body?.username || '';
//     const password = body?.password || '';
//     const subscriberEmail = body?.subscriberEmail || '';

//     let decodedToken;
//     try {
//         decodedToken = await jwt.verify(token, process.env.JWT_SECRET_KEY);
//         //  console.log("decodedTokendecodedToken",decodedToken);
//     } catch (error) {
//         console.log("errorOnDecodingToken", error)
//         // If token is invalid or missing, allow login API to proceed
//         if (httpMethod === 'POST' && username && password) {
//             // Handling login scenario
//             if (authenticateAdmin(username, password)) {
//                 const token = generateToken(username);
//                 return {
//                     statusCode: 200,
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Access-Control-Allow-Origin': '*'
//                     },
//                     body: JSON.stringify({ accesstoken: token })
//                 };
//             } else {
//                 return {
//                     statusCode: 401,
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Access-Control-Allow-Origin': '*'
//                     },
//                     body: JSON.stringify('Invalid credentials')
//                 };
//             }
//         } else if (httpMethod === 'POST' && subscriberEmail) {
//             return await addSubscriber(subscriberEmail);
//         } else {
//             return {
//                 statusCode: 401,
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Access-Control-Allow-Origin': '*'
//                 },
//                 body: JSON.stringify('Unauthorized access. Please provide a valid token.')
//             };
//         }

//     }

//     // If token is valid, proceed with API request
//     if (decodedToken) {
//         // Process API routes
//         switch (httpMethod) {
//             case 'GET':
//                 return productId ? await getProduct(productId) : await getAllProducts();
//             case 'POST':
//                 if (body.deleteProductById) {
//                     return await deleteProduct(body.deleteProductById);
//                 } else if (body.updateProductById) {
//                     return await updateProduct(body.updateProductById, body);
//                 } else if (body.uploadType && body.uploadFileType) {
//                     return await uploadDoc(body);
//                 } else if (body.getSubscriberList) {
//                     return await getAllSubscribers();
//                 }
//                 else if (!body.username && !body.password && !body.deleteProductById && !body.updateProductById) {
//                     return await createProduct(body);
//                 } else {
//                     return {
//                         statusCode: 400,
//                         headers: {
//                             'Content-Type': 'application/json',
//                             'Access-Control-Allow-Origin': '*'
//                         },
//                         body: JSON.stringify({ error: 'Invalid request for product creation' })
//                     };
//                 }
//             default:
//                 return {
//                     statusCode: 400, headers: {
//                         'Content-Type': 'application/json',
//                         'Access-Control-Allow-Origin': '*'
//                     }, body: JSON.stringify('Unsupported method')
//                 };
//         }
//     }
// };

// // Fetch all products
// const getAllProducts = async () => {
//     try {
//         const params = { TableName: TABLE_NAME };
//         const data = await dynamodb.scan(params).promise();
//         return {
//             statusCode: 200, headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             }, body: JSON.stringify(data.Items)
//         };
//     } catch (err) {
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to retrieve product list', error: err })
//         };
//     }

// };

// // Fetch all subscribers
// const getAllSubscribers = async () => {
//     try {
//         const params = { TableName: SUBSCRIBERS_TABLE_NAME };
//         const data = await dynamodb.scan(params).promise();
//         return {
//             statusCode: 200, headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             }, body: JSON.stringify(data.Items)
//         };
//     } catch (err) {
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to retrieve subscribers list', error: err })
//         };
//     }
// };

// // Fetch a single product by ID
// const getProduct = async (productId) => {
//     try {
//         const params = {
//             TableName: TABLE_NAME,
//             Key: { product_id: productId }
//         };
//         const data = await dynamodb.get(params).promise();
//         return data.Item
//             ? {
//                 statusCode: 200, headers: {
//                     'Content-Type': 'application/json',
//                     'Access-Control-Allow-Origin': '*'
//                 }, body: JSON.stringify(data.Item)
//             }
//             : {
//                 statusCode: 404, headers: {
//                     'Content-Type': 'application/json',
//                     'Access-Control-Allow-Origin': '*'
//                 }, body: 'Product not found'
//             };
//     } catch (err) {
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to retrieve product', error: err })
//         };
//     }

// };

// // Create a new product
// const createProduct = async (productData) => {
//     try {
//         const productId = uuidv4();
//         const itemToInsert = {
//             product_id: productId,
//             name: productData.name,
//             desc: productData.desc,
//             type: productData.type
//         };
//         // Upload image to S3 if present
//         if (productData.image) {
//             const extension = getExtensionFromMimeType(productData.imageType);
//             const s3Key = `media/products/${productId}.${extension}`;

//             const s3Params = {
//                 Bucket: BUCKET_NAME,
//                 Key: s3Key,
//                 Body: Buffer.from(productData.image, 'base64'),
//                 ContentType: productData.imageType,
//             };
//             await s3.upload(s3Params).promise();
//             itemToInsert.image = `https://${BUCKET_NAME}.s3.amazonaws.com/${s3Key}`;
//         }

//         const params = {
//             TableName: TABLE_NAME,
//             Item: itemToInsert
//         };
//         await dynamodb.put(params).promise();
//         return {
//             statusCode: 201, headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             }, body: JSON.stringify({ message: 'Product created successfully', product_id: productId })
//         };
//     } catch (err) {
//         console.log("addError", err)
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to create product', error: err })
//         };
//     }

// };

// const addSubscriber = async (subscriberEmail) => {
//     try {
//         // Check if the email already exists in the subscribers table
//         const checkEmailParams = {
//             TableName: SUBSCRIBERS_TABLE_NAME,
//             IndexName: "email-index", // Ensure you have a GSI on email for this query to work
//             KeyConditionExpression: "email = :email",
//             ExpressionAttributeValues: {
//                 ":email": subscriberEmail
//             }
//         };

//         const emailCheckResult = await dynamodb.query(checkEmailParams).promise();

//         // If email is found in the table, return a message saying already subscribed
//         if (emailCheckResult.Items.length > 0) {
//             return {
//                 statusCode: 409,  // 409 Conflict status code
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Access-Control-Allow-Origin': '*'
//                 },
//                 body: JSON.stringify({ message: 'Already subscribed' })
//             };
//         }

//         // If email is not found, insert the new subscriber into the table
//         const subscriberId = uuidv4();
//         const itemToInsert = {
//             subscriber_id: subscriberId,
//             email: subscriberEmail,
//         };

//         const params = {
//             TableName: SUBSCRIBERS_TABLE_NAME,
//             Item: itemToInsert
//         };
//         await dynamodb.put(params).promise();

//         return {
//             statusCode: 201,  // 201 Created status code
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Subscribed successfully', subscriber_id: subscriberId })
//         };

//     } catch (err) {
//         console.log("addSubscriberError", err)
//         return {
//             statusCode: 500, // Internal server error status code
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to add subscriber', error: err })
//         };
//     }
// };


// // Update an existing product
// const updateProduct = async (productId, productData) => {
//     try {
//         const params = {
//             TableName: TABLE_NAME,
//             Key: { product_id: productId },
//             UpdateExpression: 'set #name = :name, #desc = :desc, #type =:type' + (productData.image ? ', #image = :image' : ''),
//             ExpressionAttributeNames: {
//                 '#name': 'name',
//                 '#desc': 'desc',
//                 '#type': 'type',
//                 ...(productData.image ? { '#image': 'image' } : {}),
//             },
//             ExpressionAttributeValues: {
//                 ':name': productData.name,
//                 ':desc': productData.desc,
//                 ':type': productData.type,
//                 ...(productData.image ? { ':image': null } : {}),
//             },
//             ReturnValues: 'UPDATED_NEW'
//         };
//         // Upload image to S3 if present
//         if (productData.image) {
//             const extension = getExtensionFromMimeType(productData.imageType);
//             const s3Key = `media/products/${productId}.${extension}`;

//             const s3Params = {
//                 Bucket: BUCKET_NAME,
//                 Key: s3Key,
//                 Body: Buffer.from(productData.image, 'base64'),
//                 ContentType: productData.imageType,
//             };
//             await s3.upload(s3Params).promise();
//             params.ExpressionAttributeValues[':image'] = `https://${BUCKET_NAME}.s3.amazonaws.com/${s3Key}`;
//         }
//         const data = await dynamodb.update(params).promise();
//         return {
//             statusCode: 200, headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             }, body: JSON.stringify(data.Attributes)
//         };
//     } catch (err) {
//         console.log("updateError", err)
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to update product', error: err })
//         };
//     }

// };

// // Function to get the catalogue file URL
// const getCatalogueFile = async () => {
//     const s3Key = 'media/catalogue/catalogue.pdf';
//     const s3Url = `https://${BUCKET_NAME}.s3.amazonaws.com/${s3Key}`;

//     // Checking if the file exists
//     try {
//         await s3.headObject({ Bucket: BUCKET_NAME, Key: s3Key }).promise();
//         return {
//             statusCode: 200,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ catalogueUrl: s3Url })
//         };
//     } catch (error) {
//         return {
//             statusCode: 404,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Catalogue file not found.', error: error })
//         };
//     }
// };

// // Function to get the newsletter file URL
// const getNewsletterFile = async () => {
//     const s3Key = 'media/newsletter/newsletter.pdf';
//     const s3Url = `https://${BUCKET_NAME}.s3.amazonaws.com/${s3Key}`;

//     // Checking if the file exists
//     try {
//         await s3.headObject({ Bucket: BUCKET_NAME, Key: s3Key }).promise();
//         return {
//             statusCode: 200,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ newsletterUrl: s3Url })
//         };
//     } catch (error) {
//         return {
//             statusCode: 404,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Newsletter file not found.', error: error })
//         };
//     }
// };

// //generate presigned url
// const generatePresignedUrl = async (key, contentType) => {
//     const params = {
//         Bucket: BUCKET_NAME,
//         Key: key,
//         ContentType: contentType,
//         Expires: 3600, // URL expiration time in seconds (1 hour)
//     };
//     return await s3.getSignedUrlPromise('putObject', params);
// };

// //upload doc function
// const uploadDoc = async (data) => {
//     try {

//         let s3Key = '';
//         if (data.uploadType === "catalogue") {
//             s3Key = 'media/catalogue/catalogue.pdf';
//         } else {
//             s3Key = 'media/newsletter/newsletter.pdf';
//         }
//         const presignedUrl = await generatePresignedUrl(s3Key, data.uploadFileType);

//         return {
//             statusCode: 200,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*',
//             },
//             body: JSON.stringify({ uploadUrl: presignedUrl }),
//         };
//     } catch (err) {
//         console.error("errorGeneratingPresignedUrl", err);
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*',
//             },
//             body: JSON.stringify({ message: 'Failed to generate upload URL', error: err }),
//         };
//     }
// };

// // Delete a product
// const deleteProduct = async (productId) => {
//     try {
//         const getProductParams = {
//             TableName: TABLE_NAME,
//             Key: { product_id: productId }
//         };

//         const productData = await dynamodb.get(getProductParams).promise();

//         if (!productData.Item) {
//             return {
//                 statusCode: 404,
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Access-Control-Allow-Origin': '*'
//                 },
//                 body: 'Product not found'
//             };
//         }

//         const imageUrls = productData.Item.image; // Assuming `images` is an array of URLs or a single URL
//         const deletePromises = [];

//         // Step 4: Prepare to delete images from S3
//         if (Array.isArray(imageUrls)) {
//             // If it's an array, delete all images
//             imageUrls.forEach(imageUrl => {
//                 const s3Key = imageUrl.split('/').pop(); // Get the key from the URL
//                 const s3Params = {
//                     Bucket: BUCKET_NAME,
//                     Key: `media/products/${s3Key}`
//                 };
//                 deletePromises.push(s3.deleteObject(s3Params).promise());
//             });
//         } else if (typeof imageUrls === 'string') {
//             // If it's a single image URL, delete that image
//             const s3Key = imageUrls.split('/').pop(); // Get the key from the URL
//             const s3Params = {
//                 Bucket: BUCKET_NAME,
//                 Key: `media/products/${s3Key}`
//             };
//             deletePromises.push(s3.deleteObject(s3Params).promise());
//         }

//         await Promise.all(deletePromises);

//         const deleteParams = {
//             TableName: TABLE_NAME,
//             Key: { product_id: productId }
//         };
//         await dynamodb.delete(deleteParams).promise();

//         return {
//             statusCode: 200,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: 'Product and associated images deleted successfully'
//         };
//     } catch (err) {
//         console.error("deleteError", err);
//         return {
//             statusCode: 500,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Access-Control-Allow-Origin': '*'
//             },
//             body: JSON.stringify({ message: 'Failed to delete product', error: err })
//         };
//     }
// };

// // Utility function to get the file extension based on MIME type
// const getExtensionFromMimeType = (mimeType) => {
//     const mimeTypeToExtension = {
//         'image/jpeg': 'jpg',
//         'image/png': 'png',
//         'image/gif': 'gif',
//         'image/webp': 'webp',
//         'image/svg+xml': 'svg',
//         'image/bmp': 'bmp',
//         'image/tiff': 'tiff',
//         'application/pdf': 'pdf'
//     };
//     return mimeTypeToExtension[mimeType] || 'jpg';
// };