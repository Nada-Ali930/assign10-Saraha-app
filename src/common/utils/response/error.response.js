import { NODE_ENV } from "../../../../config/config.service.js";

export const globalErrorHandling = (error, req, res, next) => {
  const status = error.cause?.status ?? 500;
  return res.status(status).json({
    error_message : status == 500 ? "somesing went wrong" : (error.message ?? "somesing went wrong"),
    stack : NODE_ENV == "development" ? error.stack : undefined,
  });
};

export const ErrorException = ({message="Fail",status=400,extra=undefined}={})=>{
    throw new Error(message,{cause:{status,extra}})
}

//error tampletes
export const BadRequestException = ({message="BadRequestException",extra=undefined}={})=>{
    return ErrorException({message,status:400,extra})
}
export const ConflictException = ({message="conflict",extra=undefined}={})=>{
    return ErrorException({message,status:409,extra})
}
export const NotFoundException = ({message="NotFound",extra=undefined}={})=>{
    return ErrorException({message,status:404,extra})
}
export const UnauthorizedException = ({message="UnauthorizedException",extra=undefined}={})=>{
    return ErrorException({message,status:401,extra})
}
export const ForbiddenException = ({message="ForbiddenException",extra=undefined}={})=>{
    return ErrorException({message,status:403,extra})
}
