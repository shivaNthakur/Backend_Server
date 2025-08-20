import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import { User } from "../models/user.models.js";
import { uploadOnCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";


// import dotenv from "dotenv"
// dotenv.config()


const generateAccessTokenAndRefreshTokens = async(userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.genrateAccessToken();
        const refreshToken = user.generateRefreshToken();
    
        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false})
    
        return {accessToken, refreshToken}
    
    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating referesh and access token")
    }
}


const registerUser = asyncHandler( async (req,res) => {
    // get user details from frontend
    // validation - not empty
    // check if user already exists: username, email
    // check for images, check for avatar
    // upload them to cloudinary, avatar
    // create user object - create entry in db
    // remove password and refresh token field from response
    // check for user creation
    // return res

    const {fullName, email , username , password} = req.body
    console.log(req.body)
    console.log("Request body:", req.body);
    console.log("Files:", req.files);



    // validation
    if ([fullName, email, username, password].some((field) => !field || field.trim() === "")) {
  throw new ApiError(400, "All fields are required");
}

    const existedUser = await User.findOne({
        $or: [{username},{email}] // MongoDB operatore
    })

    if(existedUser) {
        throw new ApiError(409, "User with given email, user already exist")
    }

    const avatarLocalPath = req.files?.avatar?.[0]?.path
    const coverLocalPath = req.files?.coverImage?.[0]?.path


    // if(!coverLocalPath) {
    //     throw new ApiError(400, "Cover is missing")
    // }

    // const avatar = await uploadOnCloudinary(avatarLocalPath)
   
    // let coverImage = ""
    // if(coverLocalPath) {
    //     coverImage = await uploadOnCloudinary(coverLocalPath)
    // }


    let avatar ;
    try {
        avatar =await uploadOnCloudinary(avatarLocalPath);
        console.log("Uploaded Avatar", avatar);
        
    } catch (error) {
        console.log("Error uploading ", error);
        throw new ApiError(500, "Failed to upload avatar")
        
    }
    let coverImage ;
    try {
        coverImage = await uploadOnCloudinary(coverLocalPath)
        console.log("Uploaded coverImage: ", coverImage)
    } catch (error) {
        console.log("Error uploading ", error);
        throw new ApiError(500, "Failed to upload coverImage")}

    try {
        const user = await User.create({
            fullName,
            username: username.toLowerCase(),
            email,
            password,
            avatar: avatar?.url || "",
            coverImage: coverImage?.url || ""
    
        })
    
        const createdUser = await User.findById(user._id).select("-password -refreshToken")
    
        if(!createdUser) {
            throw new ApiError(400, "There is some error in creating user")
        }
    
        return res
            .status(201)
            .json(new ApiResponse(200,createdUser,"User created succesfully"))

            console.log("Avatar uploaded:", avatar)
            console.log("Cover uploaded:", coverImage)
            console.log("Trying to create user with:", {
                        fullName,
                        email,
                        password,
                        username,
                        avatar,
                        coverImage
            })
    } 
    catch (error) {

        console.log("Avatar uploaded:", avatar)
        console.log("Cover uploaded:", coverImage)
        console.log("Trying to create user with:", {           
                    fullName,
                    email,
                    password,
                    username,
                    avatar,
                    coverImage
            })
        console.log("User Creaton failed")

        if(avatar) {
            await deleteFromCloudinary(avatar.public_id)
        }

        if(coverImage) {
            await deleteFromCloudinary(coverImage.public_id)
        }

        throw new ApiError(500, "Something went wrong while registering a user and image were deleted.")
        
        
    }



console.log("Request Body:", req.body);
console.log("Email:", req.body.email);
console.log("Username:", req.body.username);


})

const loginUser = asyncHandler(async (req, res) => {

    // get data from req body -> data
    const {email, username, password} = req.body
    console.log(email);

    // Validation
    if(!email && !username) {
        throw new ApiError(400, "username or email is required")
    }


    const user = await User.findOne({
        $or: [{username}, {email}]
    })

    if(!user) {
        throw new ApiError(400, "User not found")
    }

    // validate Password
    const isPasswordValid = await user.isPasswordCorrect(password)
     if(!isPasswordValid) {
        throw new ApiError(401, "Invalid credentials")
     }

     const {accessToken, refreshToken} = await generateAccessTokenAndRefreshTokens(user._id)

    const loggedInUser = await User.findById(user._id) 
        .select("-password -refreshToken")
    
    if(!loggedInUser) {
        throw new ApiError(400, "No user loggedIn")
    }
    
    // To send all user details to the user.
    const options = {
        httpOnly: true, // this made the cookie non modifiable by the client side.
        secure: process.env.NODE_ENV === "production",

    }

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json( new ApiResponse(200,
            {user: loggedInUser, accessToken, refreshToken},
            "User logged in successfully"
        ))


})

const refreshAccessToken = asyncHandler(async(req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if(!incomingRefreshToken) {
        throw new ApiError(401, "unathorized request")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        )

        const user = await User.findById(decodedToken?._id)

        if(!user) {
            throw new ApiError(401, "Invalid Refresh Token")
        }

        if (incomingRefreshToken !== user?.refreshToken) {
            throw new ApiError(401,"Refresh Token is expired or used");
            
        }
        
        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV = "production"
        }

        const {accessToken, refreshToken: newRefreshToken} = await generateAccessTokenAndRefreshTokens(user._id)

        return res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .json(
                new ApiResponse(
                    200,
                    {accessToken, refreshToken:
                        newRefreshToken},
                        "Acess token refreshed"
                )
            )

    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid refresh token")
    }
})


const logoutUser = asyncHandler(async(req, res) => {
    await User.findByIdAndUpdate(
        req.user._id ,
           // TODO: need to come back here after middleware. // since we dont know whom we are logging out.
    )
})




export {
    registerUser,
    loginUser,
    
}