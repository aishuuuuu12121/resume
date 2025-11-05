import axious from 'axios'

const commonAPI=async (httpMethod,url,reqBody)=>{

    const reqConfig={
        method:httpMethod,
        url,
        data:reqBody
    }

    // axious instance
    return await axious(reqConfig).then(res=>{
        return res
    }).catch(err=>{
        return err
    })
}

export default commonAPI