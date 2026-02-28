import mongoose from "mongoose"
import {hash,compare,genSalt} from 'bcrypt'
import { userModel ,findOne,createOne} from "../../DB/index.js"
import { compareHash, ConflictException, BadRequestException,generateEncryption, generateDecryption, ErrorException, generateHash, NotFoundException, createLoginCredentials } from "../../common/utils/index.js"
import { HashApproachEnum , providerEnum} from "../../common/enums/index.js"
import jwt from "jsonwebtoken"
import { USER_ACCESS_TOKEN_SECRET_KEY ,USER_REFRESH_TOKEN_SECRET_KEY } from "../../../config/config.service.js"
import {OAuth2Client} from 'google-auth-library';

export const signup = async (inputs) =>{
  const {fullName,email,password,phone} = inputs
  const checkUserExist = await findOne({
    model:userModel,
    filter:{email}
  })
  if(checkUserExist){
    return ConflictException({message:"Email Exist"})
  }
  // const salt = await genSalt(SALT_ROUND,'a')  //2a
  const user = await createOne({
    model:userModel,
    data:{
      fullName,
      email,
      // password:await hash(password,SALT_ROUND),   //plaintext,salt
      // password:await hash(password,salt), 
      password:await generateHash({plaintext:password}), //bcrypt
      // password:await generateHash({plaintext:password, approach:HashApproachEnum.argon2}),  //argon2
      phone:await generateEncryption(phone)
    }
    })
  return user

}


export const login = async (inputs,issuer) =>{
  const {email,password} = inputs
  const user = await findOne({
    model:userModel,
    filter:{
      email,
      provider:providerEnum.System
    },
    // select:"-password",
    options:{
      // lean:true
    }
  })
  if(!user){
    return NotFoundException({message:"Invalid login credentials"})
  }

  if (!await compareHash({plaintext:password,ciphertext:user.password})){   //true,false   !await compare(password,user.password
    return NotFoundException({message:"Invalid login credentials"})  
  } //plain text , hash value database
  // user.phone=await generateDecryption(user.phone)

  return createLoginCredentials(user,issuer)
}
// {
//   iss: 'https://accounts.google.com',
//   azp: '574049646501-f6bfdh9fnlrfhd0nndcls14g574idod2.apps.googleusercontent.com',
//   aud: '574049646501-f6bfdh9fnlrfhd0nndcls14g574idod2.apps.googleusercontent.com',
//   sub: '117340449567199716529',
//   email: 'nhsn55988@gmail.com',
//   email_verified: true,
//   nbf: 1772312392,
//   name: 'ندى على عبد الفتاح',
//   picture: 'https://lh3.googleusercontent.com/a/ACg8ocK4XwDQGsvFBo7h-oDKOdC2B9DJflLzvN1OqhcWDBCjN0QgEA=s96-c',
//   given_name: 'ندى',
//   family_name: 'على عبد الفتاح',
//   iat: 1772312692,
//   exp: 1772316292,
//   jti: '5ca45a732bc26a8f06f03028dd744dcab9103972'
// }
const verifyGoogleAccount = async(idToken)=>{
     const client = new OAuth2Client();
      const ticket = await client.verifyIdToken({
        idToken,
        audience: "574049646501-f6bfdh9fnlrfhd0nndcls14g574idod2.apps.googleusercontent.com", 
      });
      const payload = ticket.getPayload();
      if(!payload?.email_verified){
        throw BadRequestException({message:"Fail to verify by google"})
        
      }
     return payload
}



export const LoginWithGmail = async(idToken,issuer)=>{

   const payload = await verifyGoogleAccount(idToken)
   const user = await findOne({
      model:userModel,
      filter:{email:payload.email , provider:providerEnum.Google}
   })
   if(!user){
      throw NotFoundException({message:"Not Register Account"})
   }

   return await createLoginCredentials(user,issuer); 
}

export const signupWithGmail = async(idToken,issuer)=>{

   const payload = await verifyGoogleAccount(idToken)
   console.log(payload);
   const checkUserExist = await findOne({
      model:userModel,
      filter:{email:payload.email}
   })
   if(checkUserExist){
    if(checkUserExist.provider != providerEnum.Google){
      throw ConflictException({message:"Invalid provider"})
    }
    return {status:200,credentials:await LoginWithGmail(idToken,issuer)};  //Login with gmail
   }

   const user = await createOne({
    model:userModel,
    data:{
      firstName:payload.given_name,
      lastName:payload.family_name,
      email:payload.email,
      profilePicture:payload.picture,
      confirmEmail:new Date(),
      provider:providerEnum.Google
    }
   })
   return {status:201,credentials:await createLoginCredentials(user,issuer)};   
}

