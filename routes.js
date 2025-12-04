// import the express
const express=require("express")

// import userController
const userController=require('./controller/userController')
const  bookController = require("./controller/bookController")

// import middleware
const jwtMiddleware = require("./middleware/jwtMiddleware")
const multerConfig=require("./middleware/multerMiddleware")
const jwtAdminMiddleware = require("./middleware/jwtAdminMiddleware")

// create an instance
const route=new express.Router()

// path for register
route.post('/register',userController.registerController)

// path for login
route.post('/login',userController.loginController)

// path for google login
route.post('/google-login',userController.googleLoginController)

// path get home-book
route.get('/all-home-book',bookController.getHomeBookController)
      

// ----------------------user---------------
// path for add-book
route.post('/add-book',jwtMiddleware,multerConfig.array( 'uploadImages',3),bookController.addBookController)

// path for all-book
route.get('/all-book',jwtMiddleware,bookController.getAllBookController)

// path for view a book
route.get('/view-book/:id',bookController.getABookController)

// path for update user profile
route.put('/user-profile-update',jwtMiddleware,multerConfig.single("profile"),userController.editUserProfileController)

// path for get all  user books
route.get('/user-books',jwtMiddleware,bookController.getAllUserBookController)

// path for get all user brought book
route.get('/user-brought-books',jwtMiddleware,bookController.getAllUserBroughtBookController)

// path for delete a user book
route.delete('/delete-user-books/:id',bookController.deleteUserBookController)

// path for make payment
route.put('/make-payment',jwtMiddleware,bookController.makePaymentController)


// -----------------------Admin--------------

// path for all-admin-book
route.get('/admin-all-book',jwtAdminMiddleware,bookController.getAllBookAdminController)

// path for all-book
route.put('/approve-book',jwtAdminMiddleware,bookController.approveBookController)
// path for all-admin-user
route.get('/all-users',jwtAdminMiddleware,userController.getAllUsersController)

// path for update admin users
route.put('/profile-update',jwtAdminMiddleware,multerConfig.single("profile"),userController.editAdminProfileController)

// routes export
module.exports=route
