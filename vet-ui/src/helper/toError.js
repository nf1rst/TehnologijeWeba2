export function toError (err){
    if(!err.response) return {kind: 'network'}
    if(err.response.status ==400)return {kind: 'unauthorized'}
    if(err.response.status>=500)return {kind: 'server'}
    return {kind: 'other', message: err.response?.data?.message}
}