import {Router} from 'express'
import { profile, rotateToken } from './user.service.js'
import { successResponse } from '../../common/utils/index.js'
import { tokenTypeEnum } from '../../common/enums/index.js'
import { authentication , authorization } from '../../middleware/index.js'
import {RoleEnum} from '../../common/enums/user.enum.js'
import {endpoint} from './user.authorization.js'
const router = Router() // = app

router.get('/',
    authentication(),
    authorization(endpoint.profile)    //[RoleEnum.Admin,RoleEnum.User] 
    ,async(req,res,next)=>{
    const account = await profile(req.user) 
    return successResponse({res,data:{account}})
})

router.get('/rotate-token',
    authentication(tokenTypeEnum.Refresh)
    ,async(req,res,next)=>{
    const credentials = await rotateToken(req.user,`${req.protocol}//${req.host}`)   
    return successResponse({res,data:{credentials}})
})

export default router






// router.get('/',async(req,res,next)=>{
//     const account = await profile(req.headers.authorization) 
//     return successResponse({res,data:{account}})
// })

// router.get('/rotate-token',async(req,res,next)=>{
//     const credentials = await rotateToken(req.headers.authorization,`${req.protocol}//${req.host}`)   
//     return successResponse({res,data:{credentials}})
// })