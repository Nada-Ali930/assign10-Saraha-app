import { tokenTypeEnum } from "../../common/enums/security.enum.js"
import { createLoginCredentials, decodeToken } from "../../common/utils/index.js"

export const profile =async(user)=>{
     return user
}
export const rotateToken =async(user,issuer)=>{
    return createLoginCredentials(user,issuer)
}








// export const profile =async(token)=>{
//      const account = await decodeToken({token})
//      return account
// }
// export const rotateToken =async(token,issuer)=>{
//     const user = await decodeToken({token,tokenType:tokenTypeEnum.Refresh})
//     return createLoginCredentials(user,issuer)
// }




// export const profile =async(token)=>{
    // const decodeToken = jwt.decode(token) 
    // const verifiyData= jwt.verify(token,USER_ACCESS_TOKEN_SECRET_KEY)
    
    // const user = await findById({
    //     model:userModel,
    //     id:verifiyData.sub
    // }) 
    // return user

// }
// export const rotateToken =async(token,issuer)=>{
//     const decodedToken = jwt.decode(token) 
//     const verifiyData= jwt.verify(token,USER_REFRESH_TOKEN_SECRET_KEY)
//     const user = await findById({
//         model:userModel,
//         id:verifiyData.sub
//     }) 
//     if(!user){
//         throw NotFoundException({message:"Not Register Account"})
//     }

//     return createLoginCredentials(user,issuer)
// }